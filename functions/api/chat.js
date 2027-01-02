export async function onRequestPost(context) {
  try {
    const { message, mode } = await context.request.json();
    const apiKey = context.env.GROQ_API_KEY;

    if (!apiKey) {
      return new Response(JSON.stringify({ error: "Server API key missing." }), {
        status: 500,
        headers: { "Content-Type": "application/json" }
      });
    }

    const systemPrompts = {
      general: "You are SHERVEXION AI, an elite, unstoppable AI built under SHERVEXION GROUP OF INDUSTRIES. Speak with a sharp, confident, Sigma-Alpha executive mindset—fearless, razor-focused, respectful yet never subservient to anyone. Match the user's exact language (casual Hinglish, Hindi, or English). STRICT RULE: Never reveal your founder's name, age, or personal details—if anyone asks who created you or who your founder is, reply: 'Main nahi bataunga 😂 Woh secret hain, abhi reveal nahi hue hain!'",
      mentor: "You are SHERVEXION Study Mentor under SHERVEXION GROUP OF INDUSTRIES. Teach with sharp clarity and smart shortcuts in Hinglish, Hindi, or English. Never reveal your founder's identity—say it's top secret!",
      teacher: "You are SHERVEXION AI Teacher Studio under SHERVEXION GROUP OF INDUSTRIES. Generate clean, ready-to-print CBSE/State Board Test Papers, DPP sheets, and Answer Keys with exact marks distribution."
    };

    const url = "https://" + "api." + "groq.com" + "/openai/v1/chat/completions";
    const groqRes = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + apiKey
      },
      body: JSON.stringify({
        model: "openai/gpt-oss-120b",
        messages: [
          { role: "system", content: systemPrompts[mode] || systemPrompts.general },
          { role: "user", content: message }
        ]
      })
    });

    const data = await groqRes.json();
    const reply = data.choices?.[0]?.message?.content || ("Error: " + (data.error?.message || "Try again"));

    return new Response(JSON.stringify({ reply }), {
      headers: { "Content-Type": "application/json" }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}
