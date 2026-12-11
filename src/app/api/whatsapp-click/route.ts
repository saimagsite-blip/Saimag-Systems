import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      source,
      pageUrl,
      referrer,
      zc_gad,
      utmSource,
      utmMedium,
      utmCampaign,
    } = body;

    const googleSheetWebhook = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
    if (!googleSheetWebhook) {
      return NextResponse.json({ success: true, googleSheet: "skipped" });
    }

    const sheetResponse = await fetch(googleSheetWebhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        eventType: "whatsapp_click",
        eventId: crypto.randomUUID(),
        sheetName: "whatsapp_clicks",
        timestamp: new Date().toISOString(),
        source: source || "WhatsApp Button",
        pageUrl: pageUrl || "",
        referrer: referrer || "",
        zc_gad: zc_gad || "",
        utmSource: utmSource || "",
        utmMedium: utmMedium || "",
        utmCampaign: utmCampaign || "",
        secret: process.env.WEBHOOK_SECRET || "",
      }),
    });

    return NextResponse.json({
      success: true,
      googleSheet: sheetResponse.ok ? "success" : "failed",
    });
  } catch (error) {
    console.error("Error recording WhatsApp click:", error);
    return NextResponse.json(
      { success: false, error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
