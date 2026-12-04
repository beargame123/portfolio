// 링크 미리보기(metadataBase)와 sitemap·robots 가 같은 기준 주소를 쓰게 한 곳에 둔다.
// 빌드할 때 서버에서만 읽는다. VERCEL_* 는 브라우저 번들에 들어가지 않으니 클라이언트 컴포넌트에서는 가져다 쓰지 않는다.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000')
