export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === "jaboku.pages.dev") {
    url.hostname = "jaboku.com";
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
}
