import Script from "next/script";

export default function CrispChatWidget() {
  const websiteId = process.env.NEXT_PUBLIC_CRISP_WEBSITE_ID;

  if (!websiteId) {
    return null;
  }

  const bootstrap = `
    window.$crisp = window.$crisp || [];
    window.CRISP_WEBSITE_ID = ${JSON.stringify(websiteId)};
    (function () {
      var d = document;
      var s = d.createElement("script");
      s.src = "https://client.crisp.chat/l.js";
      s.async = true;
      d.getElementsByTagName("head")[0].appendChild(s);
    })();
  `;

  return (
    <Script id="crisp-chat-widget" strategy="afterInteractive">
      {bootstrap}
    </Script>
  );
}
