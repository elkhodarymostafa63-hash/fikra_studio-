
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const key = process.env.FAL_KEY;
  const model = process.env.FAL_MODEL_ID || "fal-ai/wan/v2.7/text-to-video";

  if (!key) {
    return res.status(500).json({
      error: "مفتاح التوليد غير مضاف في إعدادات Vercel."
    });
  }

  const parts = model.split("/");
  if (parts.length < 3) {
    return res.status(500).json({ error: "إعداد الموديل غير صحيح." });
  }

  const [owner, app] = parts;

  try {
    const { action, prompt, requestId, duration = 5 } = req.body || {};

    if (action === "submit") {
      if (!prompt || typeof prompt !== "string" || prompt.length > 5000) {
        return res.status(400).json({ error: "اكتب وصفًا صحيحًا للمشهد." });
      }

      const seconds = Number(duration);
      if (!Number.isInteger(seconds) || seconds < 2 || seconds > 15) {
        return res.status(400).json({ error: "المدة يجب أن تكون من 2 إلى 15 ثانية." });
      }

      const response = await fetch(`https://queue.fal.run/${model}`, {
        method: "POST",
        headers: {
          "Authorization": `Key ${key}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          prompt,
          duration: seconds,
          aspect_ratio: "9:16",
          resolution: "720p"
        })
      });

      const data = await response.json();

      if (!response.ok) {
        return res.status(response.status).json({
          error: data.detail || data.error || "تعذر إرسال طلب التوليد."
        });
      }

      return res.status(200).json({
        success: true,
        requestId: data.request_id,
        status: data.status,
        message: "تم إرسال الفيديو إلى قائمة التوليد."
      });
    }

    if (action === "status" || action === "result") {
      if (
        typeof requestId !== "string" ||
        !/^[a-f0-9-]{36}$/i.test(requestId)
      ) {
        return res.status(400).json({ error: "رقم الطلب غير صحيح." });
      }

      const endpoint = action === "status"
        ? `https://queue.fal.run/${owner}/${app}/requests/${requestId}/status`
        : `https://queue.fal.run/${owner}/${app}/requests/${requestId}`;

      const response = await fetch(endpoint, {
        headers: { "Authorization": `Key ${key}` }
      });

      const data = await response.json();

      if (!response.ok) {
        return res.status(response.status).json({
          error: data.detail || "تعذر الحصول على حالة الفيديو."
        });
      }

      return res.status(200).json(data);
    }

    return res.status(400).json({ error: "عملية غير معروفة." });

  } catch (error) {
    return res.status(500).json({
      error: "حدث خطأ أثناء الاتصال بمحرك الفيديو."
    });
  }
}
