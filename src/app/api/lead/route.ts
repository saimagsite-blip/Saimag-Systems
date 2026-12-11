import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, message, zc_gad, productTitle } = body;

    const submissionTime = new Date().toISOString();
    const submissionId = crypto.randomUUID();

    // 1. Submit to Google Sheets ("conversions") if webhook is configured
    const googleSheetWebhook = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
    let googleSheetStatus = "skipped";
    if (googleSheetWebhook) {
      try {
        const sheetResponse = await fetch(googleSheetWebhook, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            eventType: "lead_submission",
            eventId: submissionId,
            submissionId,
            timestamp: submissionTime,
            name: name || "",
            email: email || "",
            phone: phone || "",
            message: message || "",
            zc_gad: zc_gad || "",
            productTitle: productTitle || "",
            sheetName: "conversions",
            secret: process.env.WEBHOOK_SECRET || "",
          }),
        });
        googleSheetStatus = sheetResponse.ok ? "success" : "failed";
      } catch (err) {
        console.error("Error submitting to Google Sheet:", err);
        googleSheetStatus = "error";
      }
    }

    // 2. Submit to Zoho CRM Web-to-Lead if configured
    const zohoFormUrl = process.env.ZOHO_CRM_FORM_URL || "https://crm.zoho.in/crm/WebToLeadForm";
    const zohoXnQsjsdp =
      process.env.ZOHO_CRM_XNQSJSDP ||
      "dc10bf41bbc26c360cf4975d00e8d56b8db6e8e5ca06cd284a6c7e960c0edf28";
    const zohoXmIwtLD =
      process.env.ZOHO_CRM_XMIWTLD ||
      "bb48a849613810ddedc61104c68d2e330d969fd9397898b4c1fd090e3f74d0d7f6b6fde5303ff6deec7c366731ad6951";
    let zohoStatus = "skipped";

    if (zohoXnQsjsdp && zohoXmIwtLD) {
      try {
        const origin = request.headers.get("origin") || "";
        const referer = request.headers.get("referer") || origin || "https://saimagsystems.com/";
        const userAgent = request.headers.get("user-agent") || "";
        const returnURL = process.env.ZOHO_CRM_RETURN_URL || origin || "https://saimagsystems.com";

        const formData = new URLSearchParams();
        formData.append("xnQsjsdp", zohoXnQsjsdp);
        formData.append("xmIwtLD", zohoXmIwtLD);
        formData.append("actionType", "TGVhZHM=");
        formData.append("returnURL", returnURL);

        // Lead fields
        formData.append("Last Name", name || "Website Visitor");
        formData.append("Company", name ? `${name} (Inquiry)` : "Individual");
        formData.append("Email", email || "");
        formData.append("Mobile", phone || "");
        formData.append("Phone", phone || "");
        formData.append("Description", message ? `${message}${productTitle ? ` (Interested in: ${productTitle})` : ""}` : "");

        if (process.env.ZOHO_CRM_LEAD_SOURCE) {
          formData.append("Lead Source", process.env.ZOHO_CRM_LEAD_SOURCE);
        }

        // Zoho Google Ads Tracking GCLID
        if (zc_gad) {
          formData.append("zc_gad", zc_gad);
        }

        const zohoHeaders: Record<string, string> = {
          "Content-Type": "application/x-www-form-urlencoded",
          Referer: referer,
        };
        if (origin) zohoHeaders.Origin = origin;
        if (userAgent) zohoHeaders["User-Agent"] = userAgent;

        const zohoResponse = await fetch(zohoFormUrl, {
          method: "POST",
          headers: zohoHeaders,
          body: formData.toString(),
          redirect: "manual",
        });

        const isRedirect = zohoResponse.status >= 300 && zohoResponse.status < 400;
        if (!zohoResponse.ok && !isRedirect) {
          const errText = await zohoResponse.text().catch(() => "");
          console.error("Zoho CRM rejected submission:", zohoResponse.status, errText.slice(0, 500));
        } else {
          console.log("Zoho CRM response:", zohoResponse.status, "has_zc_gad:", Boolean(zc_gad));
        }

        zohoStatus =
          zohoResponse.ok || isRedirect
            ? "success"
            : "submitted";
      } catch (err) {
        console.error("Error submitting to Zoho CRM:", err);
        zohoStatus = "error";
      }
    }

    return NextResponse.json({
      success: true,
      googleSheet: googleSheetStatus,
      zoho: zohoStatus,
    });
  } catch (error) {
    console.error("Error in lead submission API:", error);
    return NextResponse.json(
      { success: false, error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
