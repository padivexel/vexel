/**
 * Free Cloudflare Worker to relay Vexel consultation form leads to Telegram.
 *
 * Setup (100% free tier):
 * 1. Create a Worker in Cloudflare Dashboard -> Workers & Pages -> Create Worker.
 * 2. Paste this file into the Worker editor and click Deploy.
 * 3. In Worker Settings -> Variables and Secrets, add:
 *    - TELEGRAM_BOT_TOKEN (Secret): token from @BotFather
 *    - TELEGRAM_CHAT_ID   (Secret): your numeric Telegram user/channel ID
 *    - ALLOWED_ORIGIN     (Optional text): e.g. https://username.github.io
 * 4. Put the Worker URL in src/config/site.ts -> contact.formEndpoint
 *    or in GitHub Repo Settings -> Variables -> Actions -> FORM_ENDPOINT.
 */

const worker = {
  async fetch(request, env) {
    const allowedOrigin = env.ALLOWED_ORIGIN || "*";
    const corsHeaders = {
      "Access-Control-Allow-Origin": allowedOrigin,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Accept",
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (request.method !== "POST") {
      return new Response(JSON.stringify({ ok: false, error: "Method not allowed" }), {
        status: 405,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    try {
      const data = await request.json();
      const name = String(data.name || "").trim().slice(0, 120);
      const contact = String(data.contact || "").trim().slice(0, 120);
      const instagram = String(data.instagram || "").trim().slice(0, 120);
      const businessType = String(data.businessType || "").trim().slice(0, 120);

      if (name.length < 2 || contact.length < 4) {
        return new Response(JSON.stringify({ ok: false, error: "Invalid input" }), {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      const lines = [
        "📩 درخواست مشاوره جدید — وکسل (Vexel)",
        "",
        `👤 نام: ${name}`,
        `📞 راه ارتباطی: ${contact}`,
        `🏢 نوع کسب‌وکار: ${businessType || "نامشخص"}`,
      ];
      if (instagram) {
        lines.push(`📸 پیج اینستاگرام: ${instagram}`);
      }

      const tgRes = await fetch(
        `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: env.TELEGRAM_CHAT_ID,
            text: lines.join("\n"),
          }),
        }
      );

      if (!tgRes.ok) {
        return new Response(JSON.stringify({ ok: false, error: "Telegram API error" }), {
          status: 502,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    } catch {
      return new Response(JSON.stringify({ ok: false, error: "Bad request" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
  },
};

export default worker;
