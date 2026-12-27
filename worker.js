// Cloudflare Worker: gives each wish link its own preview, then opens the wish page
const SITE = "https://mdabdullahfahim.github.io/birthday/";
const API = "https://firestore.googleapis.com/v1/projects/birthday-gen/databases/(default)/documents/wishes/";
const KEY = "AIzaSyDf_SkkgmMBseueNz1nk41usGEmdduRqE8";
const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const match = url.pathname.match(/^\/([A-Za-z0-9]{20})(\.jpg)?$/);
    if (!match) return Response.redirect(SITE, 302);
    const [, id, isImage] = match;
    const res = await fetch(API + id + "?key=" + KEY);
    if (!res.ok) return Response.redirect(SITE + "?id=" + id, 302);
    const fields = (await res.json()).fields;

    if (isImage) {
      const data = fields.preview?.stringValue?.split(",")[1];
      if (!data) return new Response("No image", { status: 404 });
      const bytes = Uint8Array.from(atob(data), c => c.charCodeAt(0));
      return new Response(bytes, { headers: { "content-type": "image/jpeg", "cache-control": "public, max-age=86400" } });
    }

    const title = esc("Happy Birthday, " + fields.name.stringValue + "!");
    const text = esc(fields.from.stringValue + " sent you a birthday surprise. Tap to open it.");
    const target = SITE + "?id=" + id;
    return new Response(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${title}</title>
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${text}">
<meta property="og:url" content="${url.origin}/${id}">
<meta property="og:image" content="${url.origin}/${id}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<script>location.replace("${target}")</script>
</head><body><a href="${target}">Open your surprise</a></body></html>`,
      { headers: { "content-type": "text/html; charset=utf-8" } });
  }
};
