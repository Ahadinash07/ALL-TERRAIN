import Script from "next/script";

export function AnalyticsScripts() {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID?.trim();
  const ga4Id = process.env.NEXT_PUBLIC_GA4_ID?.trim();
  const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim();
  const callLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL?.trim();

  const primaryTagId = ga4Id || adsId;

  return (
    <>
      {/* Google Tag Manager */}
      {gtmId ? (
        <>
          <Script
            id="gtm-loader"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');`,
            }}
          />
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="Google Tag Manager"
            />
          </noscript>
        </>
      ) : null}

      {/* GA4 & Google Ads (including non-intrusive Dynamic Call Forwarding when configured) */}
      {primaryTagId ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${primaryTagId}`}
            strategy="afterInteractive"
          />
          <Script
            id="gtag-init"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
${ga4Id ? `gtag('config', '${ga4Id}', { send_page_view: true });` : ""}
${adsId ? `gtag('config', '${adsId}');` : ""}
${
  adsId && callLabel
    ? `gtag('config', '${adsId}/${callLabel}', { phone_conversion_number: '(510) 500-2651' });`
    : ""
}`,
            }}
          />
        </>
      ) : null}
    </>
  );
}
