import { portfolioData } from '@/app/data'

// 링크 미리보기(metadataBase)와 sitemap·robots 가 이력서·PDF 에 찍히는 주소(app/data.ts 의 siteUrl)와 같은 주소를 쓰게 한다.
// 빌드 환경변수로 따로 정하면 운영 주소가 둘로 갈린다(12/4 검토에서 확인).
export const siteUrl = portfolioData.siteUrl
