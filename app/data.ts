import type React from "react"
import {
  Github,
  Mail,
  Briefcase,
  BookOpen,
  PenLine,
  Code2,
  ServerCog,
  Server,
  Database,
  FlaskConical,
  Wrench,
  FileCode,
  Paintbrush,
  Puzzle,
  Leaf,
  Cloud,
  Archive,
  Network,
  DatabaseZap,
  Container,
  Box,
  GitFork,
  Users,
  FileText,
} from "lucide-react"

export interface ContactLink {
  name: string
  url: string
  icon: React.ElementType
  text?: string
}

export interface BlogLink extends ContactLink {
  description?: string
  imageUrl?: string
}

export interface Skill {
  name: string
  icon?: React.ElementType
}

export interface SkillCategory {
  name: string
  skills: Skill[]
}

export interface Experience {
  company: string
  role: string
  period: string
  department?: string
  description?: string[]
}

export interface ProjectTask {
  title: string
  items: string[]
  imageUrl?: string | string[]
}

export interface Project {
  id: string
  name: string
  shortDescription: string
  // 카드에서 접지 않아도 보이는 핵심 수치(최대 3줄). 이력서 페이지도 같은 값을 쓴다.
  highlights?: string[]
  imageUrl?: string
  imageFit?: "cover" | "contain"
  tags?: string[]
  period?: string
  role?: string
  overview?: string
  techStack?: string[]
  teamComposition?: string[]
  tasks?: ProjectTask[]
  achievements?: string[]
  figmaUrl?: string
  githubUrl?: string
  npmUrl?: string
  notionUrl?: string
  liveUrl?: string
  playStoreUrl?: string
  category?: "company" | "freelance"
  featured?: boolean
  type: "work" | "personal"
  icon?: string // Emoji or path
}

export interface EducationItem {
  institution: string
  degree: string
  period: string
  status?: string
}

export interface AwardItem {
  name: string
  date?: string
  project?: string
  issuer?: string
}

export interface CertificationItem {
  name: string
  issuer?: string
  date?: string
}

export interface PortfolioData {
  name: string
  title: string
  // 이력서(PDF)에 찍히는 사이트 주소. 환경변수가 없는 로컬 빌드에서도 같은 값이 나오도록 고정한다.
  siteUrl: string
  // 이력서 상단의 경력 요약 한 줄
  careerSummary: string
  profileImageUrl: string
  coverImageUrl: string
  introduction: string[]
  contactLinks: ContactLink[]
  blogLinks: BlogLink[]
  skillCategories: SkillCategory[]
  experiences: Experience[]
  workProjects: Project[]
  personalProjects: Project[]
  // Projects 섹션 맨 위에 폴더를 열지 않아도 보이는 대표 프로젝트 id (순서대로)
  flagshipIds: string[]
  education: EducationItem[]
  awards: AwardItem[]
  certifications: CertificationItem[]
}

const basePortfolioData: PortfolioData = {
  name: "김호영",
  title: "Backend Developer",
  siteUrl: "https://portfolio-red-phi-28.vercel.app",
  careerSummary: "경력 약 3년 2개월 (제론소프트엔·휴라 재직 약 1년 8개월, 프리랜서 1년 6개월)",
  profileImageUrl: "/profile-image.jpg",
  coverImageUrl: "https://www.notion.so/images/page-cover/solid_yellow.png",
  introduction: [
    "Kotlin과 Spring Boot로 백엔드를 개발합니다. IT 자산관리 솔루션 제로셋(ZeroSet)에서 변경 이력을 남기고 현재 상태의 무결성을 증명하는 Ledger 라이브러리를 설계해 만들었습니다. 수집 큐 적체는 운영에 가까운 규모로 로컬에 재현해 원인 네 가지를 찾아 고쳤고, 로컬 부하 측정에서 처리량이 45.3건/초에서 136.6건/초로 약 3배 올랐습니다. 수정 전후 모두 Ledger 쓰기가 동시에 도는 조건에서 같은 데이터로 잰 값입니다.",
    "도서관 대출 정보와 온라인 가격을 함께 보는 도서 검색 서비스 다독다독(dadok.kr)을 혼자 만들어 운영합니다. 2026년 9월 기준 월 방문은 약 8만 회이고, 제휴 수익이 납니다. 쿠팡 파트너스 API 이용 제한을 겪은 뒤 전역 레이트 리미터를 만들었고, 외장 SSD 언마운트 장애의 감지 시간은 약 6일에서 1시간으로 줄였습니다.",
  ],
  contactLinks: [
    { name: "Email", url: "mailto:hoyoung7827@gmail.com", icon: Mail, text: "hoyoung7827@gmail.com"},
    { name: "GitHub", url: "https://github.com/beargame123", icon: Github, text: "beargame123" },
    { name: "Kmong", url: "https://kmong.com/gig/584801", icon: Briefcase, text: "Kmong Profile" },
  ],
  blogLinks: [
    {
      name: "공부일지 - Notion",
      url: "https://zinc-puppet-0e0.notion.site/d2ce7cf69c95450e97f5f105979836ee?v=9ce5322d678c4c799199b81ff37f8e30",
      icon: BookOpen,
      description: "개인 학습 내용을 정리하는 Notion 페이지입니다.",
    },
    {
      name: "개발 블로그 - Velog",
      url: "https://velog.io/@beargame/posts",
      icon: PenLine,
      description: "Velog에 쓴 포스트를 시리즈별로 모아 둔 블로그입니다.",
      imageUrl: "https://images.velog.io/velog.png",
    },
  ],
  skillCategories: [
    {
      name: "Backend",
      skills: [
        { name: "Kotlin", icon: Code2 },
        { name: "Java", icon: Code2 },
        { name: "Spring Boot", icon: ServerCog },
        { name: "Spring MVC", icon: Server },
        { name: "Spring Security", icon: Server },
        { name: "Spring Data JPA", icon: Database },
        { name: "QueryDSL", icon: Database },
        { name: "Spring Data MongoDB", icon: Database },
        { name: "Spring for GraphQL", icon: Server },
        { name: "RabbitMQ", icon: Network },
        { name: "gRPC", icon: Network },
        { name: "JUnit 5", icon: FlaskConical },
        { name: "Mockito", icon: FlaskConical },
        { name: "MockK", icon: FlaskConical },
        { name: "Testcontainers", icon: FlaskConical },
        { name: "Gradle", icon: Wrench },
        { name: "Rust", icon: Code2 },
        { name: "Python", icon: Code2 },
      ],
    },
    {
      name: "Data",
      skills: [
        { name: "MongoDB", icon: Database },
        { name: "MySQL", icon: Database },
        { name: "Redis", icon: DatabaseZap },
      ],
    },
    {
      name: "Infra",
      skills: [
        { name: "Docker", icon: Container },
        { name: "Docker Compose", icon: Container },
        { name: "Kubernetes", icon: Box },
        { name: "Helm", icon: Box },
        { name: "GitLab CI", icon: GitFork },
        { name: "GitHub Actions", icon: Github },
        { name: "AWS EC2", icon: Cloud },
        { name: "AWS S3", icon: Archive },
        { name: "AWS RDS", icon: DatabaseZap },
        { name: "AWS Route53", icon: Network },
        { name: "Cloudflare Workers", icon: Cloud },
      ],
    },
    {
      name: "Frontend",
      skills: [
        { name: "TypeScript", icon: FileCode },
        { name: "Next.js", icon: FileCode },
        { name: "React", icon: FileCode },
        { name: "JavaScript", icon: FileCode },
        { name: "HTML", icon: FileCode },
        { name: "CSS", icon: Paintbrush },
        { name: "Thymeleaf", icon: Leaf },
      ],
    },
    {
      name: "Collaboration",
      skills: [
        { name: "Git", icon: GitFork },
        { name: "GitHub", icon: Github },
        { name: "GitLab", icon: GitFork },
        { name: "ClickUp", icon: FileText },
        { name: "Notion", icon: FileText },
        { name: "Microsoft Teams", icon: Users },
      ],
    },
  ],
  experiences: [
    {
      company: "제론소프트엔(ZeronSoftn)",
      role: "Backend Developer",
      period: "2025.12 ~ 2026.11",
      description: [
        "IT 자산관리 솔루션 ZeroSet 백엔드에서 멀티 레포 MSA를 모노레포로 합치고 헥사고날 구조로 정리",
        "Ledger 라이브러리를 직접 설계해 서비스 4개, 도메인 7개에 적용",
        "수집 큐 적체는 로컬에서 부하를 재현해 원인 네 가지를 고쳤고, MongoDB WriteConflict와 알림 약 4,970건 중복도 원인을 찾아 해결",
      ],
    },
    {
      company: "프리랜서 (크몽)",
      role: "Backend, Frontend Developer",
      period: "2024.05 ~ 2025.10",
      description: [
        "OTT 구독권 커머스 아임오티티 풀스택 단독 개발·운영, 서비스 매출 약 1.2억 원 처리",
        "타로 상담 플랫폼 타로픽 백엔드를 혼자 설계해 만듦. PG 결제(포트원·KG이니시스), WebSocket 실시간 상태, OAuth2 인증 포함",
      ],
    },
    {
      company: "휴라(HURA)",
      role: "Backend Developer",
      period: "2023.10 ~ 2024.04",
      department: "SW개발팀",
      description: [
        "실시간 PS-LTE 신호 탐지 서비스 백엔드 단독 개발. Rust·gRPC 스트림으로 데이터를 보내며 전송 주기를 1초 → 0.1초로 줄이고 CPU 사용률은 20% 이하로 낮춤",
      ],
    },
    {
      company: "휴라(HURA)",
      role: "Backend Developer (현장실습)",
      period: "2023.07.24 ~ 2023.10.23",
      department: "SW개발팀",
    },
  ],
  workProjects: [
    {
      id: "zeroset",
      name: "IT 자산관리 솔루션 제로셋(ZeroSet) 2.0",
      shortDescription: "Ledger로 무결성·감사 구조를 재설계한 IT 자산관리 솔루션(MSA)",
      type: "work",
      featured: true,
      category: "company",
      icon: "🗄️",
      period: "2025.12 ~ 2026.11",
      role: "백엔드 개발",
      liveUrl: "https://home.zeronsoftn.com/pro_zroset",
      imageUrl: "/zeroset/architecture.svg",
      imageFit: "contain",
      highlights: [
        "변경 이력을 남기고 현재 상태의 무결성을 증명하는 Ledger 라이브러리를 직접 설계해 서비스 4개에 적용",
        "운영에서만 밀리던 수집 큐를 로컬에 재현해 원인 4개를 고침. 같은 데이터로 수정 전후를 비교한 로컬 부하 측정에서 처리량 45.3 → 136.6건/초 (Ledger 쓰기가 동시에 도는 조건)",
        "MongoDB WriteConflict와 알림 약 4,970건 중복의 원인을 찾아 고치고 Testcontainers 회귀 테스트로 남김",
      ],
      overview:
        "제론소프트엔의 IT 자산관리 솔루션 ZeroSet을 안정화하고 개선하는 프로젝트입니다. 에이전트가 수집한 PC, 모니터, 프린터 같은 물리 자산과 SW 자산을 실시간으로 관리합니다. 백엔드에서는 멀티 레포 MSA를 모노레포로 합쳤습니다. 데이터가 틀어지면 복구할 수 없던 저장 구조는 최신 상태를 담는 Current와 append-only 변경 이력인 Ledger로 나눠 직접 다시 설계했고, Current가 위·변조되면 검출할 수 있게 했습니다.",
      techStack: [
        "Kotlin",
        "Spring Boot",
        "MongoDB",
        "RabbitMQ",
        "GraphQL",
        "Spring Cloud OpenFeign",
        "Protobuf",
        "Gradle (Multi-module)",
        "Docker",
        "Kubernetes",
        "Helm",
        "GitLab CI",
        "SHA-256 / Sparse Merkle Tree",
        "Testcontainers",
        "MapLibre",
        "TileServer GL",
        "Planetiler",
      ],
      teamComposition: ["제로셋(ZeroSet) 백엔드 개발"],
      tasks: [
        {
          title: "Ledger 라이브러리와 무결성 증명",
          items: [
            "저장 구조 설계안 4개를 조회 비용과 운영 부담으로 비교해 Current와 append-only Ledger를 나눔. 복원도 과거 이력을 고치지 않고 RESTORE 레코드로 남김",
            "Current 해시를 leaf로 쓰는 Sparse Merkle Tree(SMT)로 포함/비포함 증명을 만들고 검증",
            "SMT를 매번 전체 재계산하지 않고 변경 경로만 갱신하게 바꾼 뒤 트랜잭션 단위로 버퍼링해, 노드 쓰기를 코드상 트랜잭션당 bulk 1회로 줄임. 벤치마크는 하지 않음",
          ],
        },
        {
          title: "수집 큐 적체 재현과 수정 (로컬 검증)",
          items: [
            "로컬 MongoDB 레플리카셋과 RabbitMQ에 운영에 가까운 규모(PC 약 5천 대, 변경 이력 약 47만 건)를 재현해 원인 4개를 찾음",
            "분리된 주변장치 재전송을 막고, 리스너를 나누고 중복 조회를 지웠으며, 처리 못 할 메시지는 로그를 남기고 버림. 트랜잭션 안에서 만들다 실패하던 Ledger 인덱스는 시작 때 트랜잭션 밖에서 만들어 쓰기마다 돌던 풀스캔을 없앰",
            "수정 전·후 jar를 같은 데이터로 비교: 전체 PC가 한 차례 보내는 주변장치 메시지 30,790 → 13,289건, 메시지당 DB 명령 8.45 → 3.52회, 처리 불가 메시지 1건의 재전달 초당 1,046회 → 0",
          ],
        },
        {
          title: "MongoDB WriteConflict와 알림 중복 원인 규명·수정",
          items: [
            "WriteConflict는 tenant당 1건뿐인 SMT root 문서를 호출자 트랜잭션 안에서 쓰던 탓. flush를 커밋 뒤(afterCommit)로 옮기고 쓰기 서비스에 자체 트랜잭션을 둠",
            "SW 설치 알림 중복은 인덱스를 못 타는 legacy $or 조회로 트랜잭션이 수명 제한을 넘긴 탓. 롤백과 requeue가 반복될 때마다 이미 나간 알림은 되돌려지지 않고 남음",
            "조회를 인덱스에 맞추고 알림은 저장 뒤 에이전트 그룹당 1건으로 바꿈. 실제 서비스 빈으로 돌리는 Testcontainers 동시 처리 테스트를 남기고 운영 배포 차트에 반영",
          ],
        },
        {
          title: "멀티 레포 MSA를 모노레포와 헥사고날 구조로 전환",
          items: [
            "버전이 어긋나던 멀티 레포를 모노레포로 합치고, RabbitMQ 송신·수신 양쪽에 중복된 DTO와 제각각인 Exception을 공통 모듈로 모음. GitLab CI와 Dockerfile도 통합",
            "서비스 5개를 헥사고날 구조로 정리 (일부 직접 의존은 허용). Resolver가 Repository까지 직접 엮던 구조를 UseCase가 Port를 거쳐 Adapter를 부르게 바꿈",
            "위험이 낮은 서비스부터 차례로 전환. SW 자산, 물리 자산 서비스의 Feign 조회는 서비스 안에서 직접 조회하게 바꾸고, 설정 데이터를 바꾸는 쓰기 경로는 Feign으로 남김",
          ],
        },
        {
          title: "폐쇄망 지도 서버 (운영 미반영)",
          items: [
            "빌드는 사외에서 한 번만 하고 런타임에는 외부와 통신하지 않는 것을 원칙으로 삼음. 인터넷이 필요한 단계를 사전 빌드와 지오코딩 서버 한 곳으로 몰아 배경 지도는 폐쇄망 안에서만 돌게 함",
            "Planetiler로 만든 전국 타일과 글리프, 아이콘을 TileServer GL Docker 이미지에 통째로 담음. 지도 그리기는 프론트의 MapLibre가 맡고, 서버는 보이는 영역의 타일만 내줌",
            "에이전트 공인 IP 좌표는 서버가 외부 Geolocation API를 1회만 불러 MongoDB에 저장해 둠. Vue 3 + MapLibre 샘플 프론트는 데모 수준, 제품 이식 전",
          ],
        },
        {
          title: "그 밖에",
          items: [
            "감지 SW의 여러 버전을 한 줄로 자동 그룹화하는 메타 카탈로그 서비스를 새로 만듦. Trie로 정규식 후보를 좁혔고 dev 환경 SW 자산 1,470건을 카탈로그 495개로 정리",
            "폰트 자산·라이선스 관리 기능 추가. PC 그룹을 자산 그룹으로 맞추는 동기화는 고객사 요구로 스프린트 안에 만들어 릴리스 후보 버전으로 운영 배포 차트에 반영",
            "Spring Boot 2.7 → 3.5, Kotlin 1.9 → 2.3 단계적 업그레이드를 운영 배포까지 마침",
          ],
        },
      ],
      achievements: [
        "레거시 서비스를 운영하면서 새 모듈을 병행 개발해 교체했고, 기존 GraphQL·REST 요청·응답 필드는 유지(오류 응답 형식 등 일부만 변경)",
        "운영 메타데이터만 바뀐 변경은 Ledger version을 올리지 않게 하고, Current 조회가 비면 strict insert 대신 resync로 처리해 중복 자산 생성을 막음",
      ],
      tags: ["Kotlin", "Spring Boot", "MSA", "MongoDB", "Ledger", "Merkle Tree", "RabbitMQ", "GraphQL"],
    },
    {
      id: "zeron-feedback",
      name: "Zeron Space Portal 고객 피드백 관리 시스템",
      shortDescription: "폐쇄망 고객사까지 지원하는 피드백 수집·답변 시스템",
      type: "work",
      featured: true,
      category: "company",
      icon: "💬",
      period: "2026.03 ~ 2026.06",
      role: "백엔드 개발 (스키마 설계 ~ 관리 기능)",
      overview:
        "제론소프트엔의 제품(ZeroSet, ZeroMon 등)을 쓰는 고객의 피드백을 모으고 답변까지 관리하는 시스템입니다. 3월에는 피드백 서비스의 도메인과 스키마 설계, 백엔드 첫 릴리스를 맡았고, 6월에는 답변 기능과 Zeron Space Portal 관리 화면, 서비스 고도화까지 마쳤습니다. 인터넷이 차단된 폐쇄망 고객사가 많은 제품이라 실시간 연동 대신 export/import 방식으로 설계했습니다.",
      techStack: ["Kotlin", "Spring Boot", "GraphQL", "MongoDB", "GitLab CI"],
      teamComposition: ["백엔드 1명 (본인), 관리 프론트 겸업"],
      tasks: [
        {
          title: "피드백 서비스 백엔드 설계 및 최초 릴리스",
          items: [
            "피드백 도메인·스키마 구조 설계 문서 작성",
            "피드백 수집/조회 GraphQL API를 만들어 첫 버전 릴리스",
            "한 피드백에 flag(new, answered, bug 등)를 여러 개 달 수 있게 설계",
          ],
        },
        {
          title: "답변 기능과 export/import 파이프라인",
          items: [
            "답변 등록 GraphQL API 추가. Portal에서 export한 답변을 폐쇄망 고객사가 피드백 서비스로 import하는 흐름 구현",
            "export JSON에서는 status, deleted 필드와 삭제된 행을 빼고 고객사 식별용 tenant_id를 넣음",
            "중복 검사를 existsById 반복 호출 대신 findAllById 벌크 조회로 처리하는 등 쿼리 성능 검토",
          ],
        },
        {
          title: "Zeron Space Portal 피드백 관리 화면",
          items: [
            "분류, 답변 상태, 담당자, 테넌트 컬럼을 둔 피드백 리스트 관리 화면 개발",
            "답변 Export·Import 버튼 및 처리 흐름 연동",
          ],
        },
        {
          title: "서비스 고도화",
          items: [
            "테넌트별 리스트 보기 및 답변 Export 기능 추가",
            "페이지 링크로 제품 카테고리(ZeroSet, ZeroMon 등)를 자동 분류하고, 판별이 안 되면 수동으로 고칠 수 있게 함",
            "제품별 필터링, 리스트 내 스크린샷 미리보기 등 운영 편의 개선",
          ],
        },
      ],
      achievements: [
        "3개월간 피드백 시스템의 스키마를 설계하고 백엔드와 관리 화면을 개발",
        "폐쇄망 고객사를 위해 export/import 방식의 오프라인 피드백 파이프라인 설계",
        "tenant_id를 1회 발급하는 등 폐쇄망에서도 인증과 고객사 식별이 되도록 설계",
      ],
      tags: ["Kotlin", "Spring Boot", "GraphQL", "MongoDB", "폐쇄망"],
    },
    {
      id: "taropick",
      name: "타로픽(TAROPICK)",
      shortDescription: "타로 운세 상담 플랫폼",
      type: "work",
      featured: true,
      category: "freelance",
      icon: "🔮",
      period: "2025.04 ~ 2025.05",
      role: "백엔드 개발",
      liveUrl: "https://youtube.com/shorts/98QF26q2ncA",
      imageUrl: "/taropick-main-banner.png",
      overview:
        "의뢰를 받아 만든 실시간 타로 상담 플랫폼입니다. 결제, 실시간 기능, 인증을 포함한 백엔드 전반을 혼자 설계해 만들었습니다. 개발은 마쳤지만 클라이언트 사정으로 정식 출시되지 않아 운영 지표는 없습니다.",
      techStack: [
        "Java",
        "Spring Boot",
        "RestClient",
        "QueryDsl",
        "Spring Security",
        "OAuth2",
        "WebSocket",
        "Docker",
        "AWS EC2",
        "AWS S3",
        "PortOne API (KG이니시스)",
      ],
      teamComposition: ["프론트엔드 1명", "백엔드 1명", "디자인 1명"],
      tasks: [
        {
          title: "메인 화면과 상담사 목록, 프로필",
          items: [
            "메인 배너와 UI 디자인 구현, 실시간 상담사 목록 표시와 신규순 등 필터링",
            "상담사 상태(상담 가능/불가능)와 실시간 페이지 조회수 표시",
            "상담사 상세 페이지(소개, 전문분야, 경력)와 사용자 후기 작성, 조회 기능",
          ],
          imageUrl: ["/taropick-counselor-list-v2.png", "/taropick-counselor-profile-v2.png"],
        },
        {
          title: "사용자 인증과 결제 연동 (KG이니시스)",
          items: [
            "OAuth로 SNS 로그인을 붙이고 포인트, 연락처 등 사용자 정보 관리",
            "상담 요금제 선택 기능과 포트원 API로 KG이니시스 결제창 연동",
            "결제 성공/실패 로직 처리와 사용자 알림",
          ],
          imageUrl: ["/taropick-payment-selection-v2.png", "/taropick-payment-gateway-v2.png"],
        },
        {
          title: "실시간 기능과 백엔드 API",
          items: [
            "WebSocket으로 실시간 접속자 확인 기능 구현",
            "Spring Boot로 REST API를 개발하고, 데이터베이스 쿼리는 QueryDsl로 작성",
            "Spring Boot 3에 맞춰 Security Config와 Swagger 코드 리팩토링, Enum 클래스로 에러 응답을 통일한 전역 에러 처리",
          ],
        },
        {
          title: "인프라와 배포",
          items: [
            "Docker로 서비스 컨테이너화",
            "AWS EC2, S3로 배포와 운영 환경 구성",
          ],
        },
      ],
      achievements: [
        "WebSocket으로 상담사 상태와 페이지 동시 접속자를 실시간 표시",
        "포트원(PortOne) API로 KG이니시스 결제를 연동하고 성공, 실패, 취소 흐름과 사용자 알림까지 처리",
        "Spring Boot 3에서 복잡한 동적 검색과 정렬 쿼리를 QueryDsl로 타입 안전하고 읽기 쉽게 작성",
      ],
      tags: ["Java", "Spring Boot", "AWS", "WebSocket", "OAuth", "Payment Gateway"],
    },
    {
      id: "imott",
      name: "아임오티티(IMOTT)",
      shortDescription: "매출 약 1.2억 원을 처리한 OTT 구독권 할인 판매 커머스",
      type: "work",
      featured: true,
      category: "freelance",
      icon: "📺",
      period: "2024.10 ~ 현재",
      role: "백엔드, 프론트엔드 개발",
      liveUrl: "https://imott.co.kr/",
      imageUrl: "/imott-logo.jpg",
      highlights: [
        "네이버 주문 자동 접수와 고객 메일 자동 발송으로 수작업 응대를 줄임",
        "재고, 매출, 매입가, 커미션을 시각화한 직원/어드민 대시보드를 만들고 한국어와 영어를 지원",
        "백엔드와 Thymeleaf 프론트, AWS 배포까지 혼자 맡은 풀스택 개발",
      ],
      overview:
        "여러 OTT 구독권을 할인가에 판매하는 커머스 서비스입니다. 백엔드와 프론트를 혼자 맡았고, 별도 프론트 인력 없이 빠르게 출시하려고 화면은 Thymeleaf 서버 렌더링으로 만들었습니다. 네이버 등으로 들어오는 주문은 사람이 일일이 접수하고 응대해야 했는데, 주문 자동 접수와 고객 메일 자동 발송으로 운영 부담을 줄였습니다. 재고와 매출, 커미션을 확인하는 직원/어드민 대시보드도 만들었습니다.",
      techStack: [
        "Java",
        "Spring Boot",
        "Thymeleaf",
        "HTML",
        "CSS",
        "JavaScript",
        "Docker",
        "AWS EC2",
        "AWS RDS",
        "AWS S3",
        "MySQL",
      ],
      teamComposition: ["풀스택 1명 (본인)", "디자인 1명"],
      tasks: [
        {
          title: "자동 주문 접수 및 메일 발송 기능 개발",
          items: [
            "네이버 주문 자동 접수",
            "고객 메일 자동 발송 (주문 완료/재고 부족 알림)",
          ],
          imageUrl: "/imott-email-confirmation.png",
        },
        {
          title: "로그인 페이지 개발",
          items: [
            "직원/어드민 로그인 기능",
            "권한에 따른 페이지 리다이렉션",
          ],
          imageUrl: "/imott-login.png",
        },
        {
          title: "직원 페이지 개발",
          items: [
            "일일 재고 목표 및 등록 현황 확인",
            "기간별 커미션 조회",
            "총 등록 재고 및 재결제 재고 확인",
          ],
          imageUrl: "/imott-employee-dashboard-v2.png",
        },
        {
          title: "어드민 페이지 개발",
          items: [
            "총 재고 현황 대시보드",
            "매출/매입가/커미션 등 그래프 시각화",
            "잔액 계산기와 주문 날짜 필터",
          ],
          imageUrl: "/imott-admin-dashboard-v2.png",
        },
        {
          title: "판매된 계정 대시보드 개발",
          items: [
            "판매 계정 리스트 조회",
            "다국어 지원 (한국어/영어)",
          ],
          imageUrl: "/imott-sold-accounts-v2.png",
        },
        {
          title: "Thymeleaf를 이용한 프론트엔드 개발",
          items: [
            "백엔드와 같은 프로젝트 안에서 Thymeleaf로 화면 구현",
          ],
        },
      ],
      achievements: [
        "직접 만들고 운영한 서비스가 매출 약 1.2억 원을 처리",
      ],
      tags: ["Java", "Spring Boot", "Thymeleaf", "AWS"],
    },
    {
      id: "cert-exam",
      name: "(주)오O 자격진흥원",
      shortDescription: "자격증 발급 및 온라인 시험 서비스",
      type: "work",
      category: "freelance",
      icon: "📜",
      period: "2024.08 ~ 2024.11",
      role: "풀스택 개발",
      imageUrl: "/cert-exam-subject-management.png",
      overview:
        "자격증 발급과 온라인 시험을 제공하는 서비스입니다. 풀스택 개발을 혼자 맡아 OAuth 로그인, 카카오톡 자동 알림, 결제를 붙이고 관리자 페이지를 만들었습니다.",
      techStack: [
        "Kotlin",
        "Spring Boot",
        "Thymeleaf",
        "MySQL",
        "WebClient",
        "OAuth2",
        "PortOne API (KG이니시스)",
        "KakaoTalk API",
      ],
      teamComposition: ["풀스택 1명 (본인)"],
      tasks: [
        {
          title: "OAuth 사용자 인증",
          items: [
            "Kakao, Google OAuth 연동 회원가입 및 인증 구현",
            "사용자 요청에 따른 필터 및 정렬 기능",
          ],
          imageUrl: "/cert-exam-kakao-login.png",
        },
        {
          title: "카카오톡 메시지 자동 전송 기능 구현",
          items: [
            "카카오톡 알림톡 API를 연동해 알림 전송 로직 설계",
            "시험 접수, 결과(합격/불합격 등) 자동 메시지 전송",
            "메시지 포맷 및 전송 조건 커스터마이징",
          ],
          imageUrl: "/cert-exam-kakaotalk-notifications.png",
        },
        {
          title: "결제 시스템 연동 (KG이니시스)",
          items: [
            "포트원 API로 KG이니시스 결제 연동",
            "결제 성공/실패 페이지 처리 및 알림",
          ],
          imageUrl: "/cert-exam-payment-gateway.png",
        },
        {
          title: "과목 및 시험 관리 기능 개발",
          items: [
            "과목/시험 CRUD 기능 및 UI 구성 (관리자)",
            "Thymeleaf 템플릿으로 관리자/사용자 페이지 동적 구성",
          ],
          imageUrl: "/cert-exam-subject-management.png",
        },
      ],
      achievements: [
        "카카오톡 알림톡으로 시험 접수, 결과 안내 등을 자동 발송",
        "KG이니시스 결제를 포트원 API로 연동하고 성공/실패 처리 구현",
        "Thymeleaf로 관리자 페이지와 사용자 시험 응시 페이지 개발",
      ],
      tags: ["Kotlin", "Spring Boot", "Thymeleaf", "OAuth", "Payment Gateway", "Kakao API"],
    },
    {
      id: "hura-bigdata",
      name: "(주)휴라 - 기정원 빅데이터",
      shortDescription: "데이터 저장 및 이상 신호 데이터 수집 서비스",
      type: "work",
      category: "company",
      icon: "📊",
      period: "2024.01 ~ 2024.04",
      role: "백엔드 개발 및 인프라 구성",
      imageUrl: "/hura-logo.jpg",
      overview: "(주)휴라에서 진행한 기정원 빅데이터 서비스 중 외부망, 내부망 데이터 송수신 부분입니다.",
      techStack: ["Rust", "Docker", "MongoDB", "Kafka", "Ubuntu", "Ceph", "Milvus", "Kubernetes (NodePort)"],
      teamComposition: ["백엔드 2명"],
      tasks: [
        {
          title: "외부망, 내부망 작업",
          items: [
            "Ceph(S3, Dashboard), Milvus, Kafka, MongoDB 외부 연결 구성",
            "NodePort를 이용한 Kubernetes Node 접근 및 포트 변경",
            "라우터 포트 허용 및 외부 접근 테스트",
          ],
        },
        {
          title: "OS 설치 및 인프라 구성",
          items: [
            "Ubuntu 설치 및 최적화",
            "Master Node 에러 해결",
          ],
        },
      ],
      achievements: [
        "외부에서 MongoDB, Kafka에 연결할 수 있게 구성",
      ],
      tags: ["Rust", "Docker", "Kafka", "MongoDB"],
    },
    {
      id: "hura-pslte",
      name: "(주)휴라 - PS-LTE",
      shortDescription: "실시간 PS-LTE 신호 탐지 서비스",
      type: "work",
      featured: true,
      category: "company",
      icon: "📡",
      period: "2023.08 ~ 2024.03",
      role: "백엔드 개발",
      imageUrl: "/hura-logo.jpg",
      overview: "PS-LTE 신호를 실시간으로 탐지해 데이터 값, 신호 세기 등을 분석하고 위치를 계산하는 서비스입니다.",
      techStack: ["Rust", "Python", "gRPC", "Docker", "Ubuntu"],
      teamComposition: ["프론트엔드 2명", "백엔드 1명 (본인)", "Python 개발(AI) 1명"],
      tasks: [
        {
          title: "PS-LTE 코드 개발",
          items: [
            "gRPC 서버/클라이언트 통신을 설계하고, 스트림 연결로 실시간 데이터를 처리하도록 구현",
            "알고리즘은 Python이 처리하고 데이터는 Rust로 전송하는 Rust-Python 연동 모듈 작성",
          ],
        },
        {
          title: "Mini PC 설치 및 세팅",
          items: [
            "Mini PC에 Ubuntu를 설치해 최적화하고 Static IP, 방화벽, 포트포워딩 등 네트워크 설정",
            "Docker 환경을 구성해 서비스를 패키징하고 배포 스크립트로 배포 자동화",
            "시스템 서비스로 등록해 부팅 시 자동 실행",
          ],
        },
        {
          title: "gRPC 속도 리팩토링",
          items: [
            "데이터 전송 주기 1초 → 0.1초로 개선",
            "Unary 방식(요청-응답) 코드 개발 및 개선",
          ],
        },
        {
          title: "시스템 테스트와 인수인계",
          items: [
            "테스트 데이터를 모아 성능 프로파일링과 부하 테스트 진행",
            "신호 세기 오차율 분석 및 필터링 알고리즘 개선",
            "인수인계용으로 코드 주석과 문서를 쓰고, 구조와 데이터 흐름을 보여 주는 테스트 코드 작성",
          ],
        },
      ],
      achievements: [
        "데이터 전송 주기를 1초 → 0.1초로 단축",
        "CPU 사용률을 20% 이하로 낮춤",
        "부팅 후 1분 안에 전체 서비스가 자동으로 올라오게 함",
      ],
      tags: ["Rust", "Python", "gRPC", "IoT"],
    },
  ],
  personalProjects: [
    {
      id: "dadok",
      name: "다독다독 (dadok.kr)",
      shortDescription: "도서관 대출 정보와 온라인 가격을 함께 보는 도서 검색 서비스",
      type: "personal",
      featured: true,
      icon: "📚",
      imageUrl: "/dadok/home.jpg",
      imageFit: "cover",
      highlights: [
        "혼자 만들어 운영하는 실서비스로 2026년 9월 기준 월 방문 약 8만 회, 제휴 수익 발생",
        "쿠팡 파트너스 API 36시간 이용 제한을 겪은 뒤 Durable Object로 전역 레이트 리미터를 만들어 fail-closed로 운영",
        "외장 SSD 언마운트 장애의 감지 시간을 약 6일에서 1시간으로 줄임",
      ],
      tags: ["Kotlin", "Spring Boot", "MongoDB", "Next.js", "Cloudflare Workers", "Durable Objects"],
      period: "2026.05 ~ 운영 중",
      role: "기획·개발·운영 (1인)",
      liveUrl: "https://dadok.kr",
      overview:
        "읽고 싶은 책을 찾으면 가까운 도서관 소장 여부와 온라인 가격을 한 화면에서 보여 주는 서비스입니다. 2026년 5월에 시작해 프론트, API 게이트웨이, 백엔드, 집 미니PC 인프라까지 혼자 만들고 운영합니다. 2026년 9월~10월 초 기준 월 20만~30만 원대 제휴 수익이 납니다. 설계와 운영 판단은 직접 하고, 구현과 리뷰에는 Claude Code를 씁니다.",
      techStack: [
        "Kotlin",
        "Spring Boot 3.5",
        "MongoDB",
        "Next.js 16",
        "TypeScript",
        "OpenNext",
        "Cloudflare Workers",
        "Durable Objects",
        "Cloudflare R2",
        "Cloudflare Tunnel",
        "Docker Compose",
      ],
      teamComposition: ["1인 기획·개발·운영"],
      tasks: [
        {
          title: "Cloudflare 엣지 + 집 미니PC 백엔드 아키텍처",
          items: [
            "책 상세 약 31만 페이지는 ISR로 서빙하고, 표지 약 29만 장과 도서관 정보는 미니PC에 쌓아 외부 의존도를 줄임",
            "Worker와 미니PC 왕복 2~3초 중 서버 처리는 약 5ms. 요청마다 새로 맺는 연결이 원인임을 계측으로 확인하고 Cloudflare Tunnel로 전환",
          ],
          imageUrl: "/dadok/architecture.svg",
        },
        {
          title: "쿠팡 파트너스 API 이용 제한과 전역 레이트 리미터",
          items: [
            "쿠팡 파트너스 검색 API가 과도한 호출로 36시간 이용 제한됨. 엣지마다 Worker가 따로 돌아 전역 호출 수를 알 수 없었고, JS를 실행하는 크롤러와 저장 장치 장애 때의 fail-open을 의심했지만 확정하지 못함",
            "원인과 상관없이 막히도록 Durable Object 하나로 전체 호출 수에 상한을 두고, 리미터가 고장 나면 아예 호출하지 않게(fail-closed) 함. 하루 수수료를 잃는 것보다 다시 제한받는 쪽이 더 비싸다고 봤음",
            "크롤러 요청에는 바로 응답하고 같은 키워드의 동시 요청은 하나로 합쳐(isolate 단위) 낭비 호출을 줄임. 호출마다 로그를 남겨 처음으로 호출량을 잴 수 있게 함",
          ],
        },
        {
          title: "도서관 정보나루 API 하루 30,000회 호출 예산",
          items: [
            "매일 돌던 전체 크롤(예산표 추정 약 22,800회)을 주 1회로 줄이고 평일엔 신간만 수집",
            "호출 수를 MongoDB에 주기적으로 저장해 재시작해도 유지하고, 소비처별 차단선으로 검색과 상세 호출이 마지막까지 남게 함",
            "JS를 실행하는 크롤러 탓에 한도 80% 경보가 이틀 연속 울림. 크롤러 게이트로 막고 보강 작업 상한을 낮춰 하루 사용량을 한도의 19~23%로 내렸고, 이후 다시 늘어난 크롤러 트래픽은 WAF 규칙으로 막음",
          ],
        },
        {
          title: "저장 장치 장애와 단계별 가드",
          items: [
            "외장 SSD가 USB 순간 끊김으로 언마운트된 채 컨테이너가 재시작되면 내장 디스크의 옛 사본 DB로 뜸. 한 번은 약 6일간 옛 데이터로 운영된 뒤에야 발견",
            "센티넬 파일, MongoDB 마커 문서, 매시 점검 메일을 붙여 감지 시간을 약 6일에서 1시간으로 줄임. 이후 같은 유형의 장애가 다시 났을 때는 1시간 안에 감지해 사본 DB 운영 없이 수 분 만에 복구",
            "옛 사본 DB로 계속 서비스하기보다 잠깐 멈추는 편이 낫다고 보고 SSD가 아니면 DB가 뜨지 않게 함. I/O가 멈추는 장애는 아직 내부 가드로 못 잡음",
          ],
        },
        {
          title: "콜드 스타트마다 ISR 캐시가 무효가 되던 문제",
          items: [
            "새 Worker isolate가 뜰 때마다 캐시가 STALE로 판정돼 외부 API를 다시 부르는 것을 응답 헤더로 확인. 원인은 프레임워크의 revalidate 1초 폴백",
            "OpenNext 캐시 인터셉션으로 Next 서버에 들어가기 전에 캐시를 판정하게 바꿈. 배포 뒤 작가 페이지 10개의 두 번째 요청이 10/10 HIT",
          ],
        },
        {
          title: "Java 백엔드를 Kotlin·MongoDB로 이전",
          items: [
            "메모리와 디스크 JSON으로 돌던 Java 백엔드가 OOM으로 죽은 뒤 Spring Boot 3.5, Kotlin, MongoDB로 옮김",
            "옛 컨트롤러의 매핑 경로를 새 코드와 전수 대조하고 AI 에이전트로 줄 단위 비교까지 돌려 내부 로직 회귀 8건을 찾아 바로잡음",
            "야간 크롤 저장의 lost update는 필드 단위 $set/$inc로 막고, 코퍼스에 없는 ISBN 조회마다 돌던 29만 건 COLLSCAN은 폴백 조건 수정과 sparse 인덱스로 없앰",
          ],
        },
        {
          title: "화면",
          items: [
            "홈, 책 상세(대출 횟수와 순위, 줄거리, 구매 링크), 검색 결과, 출석과 포인트",
          ],
          imageUrl: ["/dadok/home.jpg", "/dadok/book-detail.jpg", "/dadok/search.jpg", "/dadok/reading.jpg"],
        },
      ],
      achievements: [
        "월 페이지뷰 약 13만 회. 방문과 페이지뷰는 Cloudflare Web Analytics에서 봇 필터를 적용해 셈",
        "GA4 세션 기준 유입의 84%가 네이버 검색. 네이버에서 검색 클릭 하루 약 2천 회, 색인 약 21만 페이지",
        "2026년 10월 초 기준 2회 이상 출석한 사용자 약 3,700명",
      ],
    },
    {
      id: "devdeck",
      name: "DevDeck",
      shortDescription: "일정, 음악, Git 작업을 터미널 한 곳에서 처리하는 개발자용 CLI, npm 다운로드 1,000회 이상",
      type: "personal",
      featured: true,
      icon: "🎴",
      imageUrl: "/devdeck-banner.png",
      imageFit: "contain",
      highlights: [
        "일정을 보는 Daily Dashboard와 음악을 재생하는 Terminal Jukebox, Git 작업까지 deck 명령 하나로 터미널에서 처리",
        "캐시와 백그라운드 갱신으로 시작 속도 저하를 줄임",
        "한국어, 영어, 일본어, 중국어를 지원하고 환경 진단과 업데이트 확인을 자동화",
      ],
      tags: ["Node.js", "CLI", "Git", "mpv", "yt-dlp", "i18n", "Terminal UI"],
      period: "2026.02 ~ 현재",
      role: "기획, 개발 (1인)",
      githubUrl: "https://github.com/KR-Devdeck/devdeck",
      npmUrl: "https://www.npmjs.com/package/@beargame/devdeck",
      overview:
        "회사와 개인 개발 흐름이 끊기지 않게 하려고 만든 터미널 도구입니다. `deck` 하나로 Daily Dashboard, Terminal Jukebox, Git Manager를 실행하고, 시작 시 환경 진단과 업데이트 확인까지 자동으로 처리합니다.",
      techStack: ["Node.js", "JavaScript", "Inquirer", "Axios", "Chalk", "mpv", "yt-dlp", "npm"],
      teamComposition: ["1인 개발"],
      tasks: [
        {
          title: "Daily Dashboard 구현",
          items: [
            "Todo/Workflow 체크, 날짜/시간 표시를 터미널 박스 UI로 구성",
            "Open-Meteo 날씨와 개발 명언 API 연동, 실패 시 fallback 처리",
            "캐시를 두고 백그라운드에서 갱신해 시작 속도 저하를 줄임",
          ],
          imageUrl: "/devdeck-daily-shot.png",
        },
        {
          title: "Terminal Jukebox 구현",
          items: [
            "yt-dlp로 음악 검색과 스트리밍 재생",
            "mpv 연동으로 백그라운드 재생/제어",
            "재생목록, 루프, 시크, 볼륨 조절, 재개 재생 등 플레이어 기능",
          ],
          imageUrl: "/devdeck-music-shot.png",
        },
        {
          title: "Git Manager 구현",
          items: [
            "트리에서 여러 파일과 폴더를 골라 스테이징·언스테이징",
            "커밋/푸시/풀 메뉴형 흐름으로 반복 Git 작업 단순화",
            "상태 요약 및 변경 파일 탐색 UX 개선",
          ],
          imageUrl: "/devdeck-git-shot.png",
        },
        {
          title: "설정, 다국어, 자동 점검",
          items: [
            "시작 도구 선택, 자동 Doctor/자동 Update, 테마 설정 지원",
            "한국어/영어/일본어/중국어 i18n 적용",
            "초기 실행 시 환경 진단과 업데이트 확인 자동화",
          ],
        },
      ],
      achievements: [
        "npm에 배포해 1,000회 이상 다운로드됨",
      ],
    },
    {
      id: "haru2end-2.0",
      name: "하루의끝 2.0",
      shortDescription: "BackEnd, FrontEnd, Android를 혼자 개발해 Google Play에 출시한 다이어리형 커뮤니티",
      type: "personal",
      featured: true,
      icon: "🌙",
      imageUrl: "/haru2end/logo.png",
      tags: [
        "Kotlin",
        "Spring Boot",
        "Java",
        "React",
        "i18next",
        "react-i18next",
        "React Native",
        "OAuth2.0",
        "JWT",
        "Self-hosting"
      ],
      period: "2025.07.02 ~ 2025.09.27",
      role: "Front-End, Back-End, Android, Design",
      overview:
        "하루를 기록하고 감정을 나누는 다이어리형 커뮤니티입니다. 백엔드와 프론트, 안드로이드, 디자인을 혼자 맡았습니다. 이전 프로젝트들은 AWS의 EC2, RDS, S3를 썼지만, 이번에는 비용 없이 인프라를 직접 다뤄 보려고 자체 미니PC에 서버와 DB, 스토리지를 올렸습니다. 현재 haru2end.com에서 운영 중이며 Google Play에도 출시했습니다.",
      techStack: ["Kotlin", "Spring Boot 3.x", "Java21", "Redis", "MySQL", "React", "react-i18next", "React Native", "OAuth2.0", "JWT", "Docker", "Self-hosted MiniPC"],
      teamComposition: ["1인 개발 (Front-End, Back-End, Android, Design)"],
      tasks: [
        {
          title: "다크 모드, 다국어, Google Play 출시",
          items: [
            "다크/라이트 모드 전환과 i18next 다국어를 지원하고, React Native로 만든 Android 앱을 Google Play에 출시했습니다.",
          ],
          imageUrl: ["/haru2end/dark.png", "/haru2end/light.png", "/haru2end/china.png", "/haru2end/english.png", "/haru2end/japan.png", "/haru2end/google-play-screenshot.png"],
        },
        {
          title: "로컬 회원가입 및 로그인 / SNS 로그인",
          items: [
            "하루의끝 계정을 직접 만드는 로컬 회원가입과 카카오, 구글 계정 가입을 구현했습니다.",
            "카카오, 구글 로그인은 OAuth 2.0 code 방식으로 구현했고, 로그인하면 JWT 액세스 토큰과 리프레시 토큰을 발급해 인증합니다.",
          ],
          imageUrl: "https://www.youtube.com/embed/vRXt4EmXfLc",
        },
        {
          title: "음악(mp3) 지원",
          items: [
            "기본으로 mp3 3가지 정도를 들을 수 있고, 원하면 자신의 mp3나 mp4를 넣어 들을 수도 있습니다.",
          ],
          imageUrl: "https://www.youtube.com/embed/mVVlhaOaeQQ",
        },
        {
          title: "일기 작성, 목록, 자세히 보기",
          items: [
            "일기 작성: 오늘의 감정을 고르고, 썸네일로 쓸 사진과 제목, 내용을 넣어 저장합니다.",
            "일기 목록: 내가 쓴 일기를 최신순으로 보고, 커뮤니티에 공유하거나 삭제할 수 있습니다.",
            "일기 자세히 보기: 제목과 내용, 작성 시각, 그때의 감정, 글자 수가 나오고, 사진은 본문 위에 보이며 누르면 크게 볼 수 있습니다.",
          ],
          imageUrl: "https://www.youtube.com/embed/bogyxTg5Bds",
        },
        {
          title: "커뮤니티 탭",
          items: [
            "내 일기를 공유하고 서로의 일기를 보며 소통하는 커뮤니티 기능을 만들었습니다.",
            "최신순, 인기순, 감정 카테고리별로 글을 볼 수 있고, 글마다 조회수와 댓글, 좋아요 수가 보이며 댓글을 달 수 있습니다.",
          ],
          imageUrl: "https://www.youtube.com/embed/2PbvPAeawrU",
        },
        {
          title: "공유하기",
          items: [
            "공유하기 버튼으로 하루의끝을 모르는 사람들에게도 일기를 공유할 수 있습니다.",
          ],
          imageUrl: "https://www.youtube.com/embed/nn0hPVa2QRA",
        },
      ],
      achievements: [
        "EC2, RDS, S3 대신 자체 미니PC에 서버와 DB, 스토리지를 직접 구축해 운영했습니다.",
        "평소 Java로 하던 Spring Boot 개발을 이번에는 Kotlin으로 해서 Null 안전성을 높였습니다.",
      ],
      githubUrl: "https://github.com/KR-TD",
      liveUrl: "https://haru2end.com",
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.diaryphone&hl=ko",
      notionUrl: "https://haru2end.notion.site/Haru2End-26244522a025803b8cdfcbd90c3b0822?pvs=73",
    },
    {
      id: "ziti",
      name: "ZITI(지티)",
      shortDescription: "스크린샷과 음성 입력을 지원하는 AI 채팅 크롬 확장 프로그램",
      type: "personal",
      icon: "🤖",
      imageUrl: "/ziti-banner.jpg",
      tags: [
        "Java",
        "Spring Boot",
        "JPA",
        "MongoDB",
        "OpenAPI",
        "Socket",
        "JavaScript",
        "HTML",
        "CSS",
        "Chrome Extension",
        "AI",
      ],
      period: "2025.04.06 ~ 2025.06.02",
      role: "BackEnd (100%), FrontEnd (70%), PM",
      githubUrl: "https://github.com/KR-ZITI",
      overview:
        "ZITI는 Zealously Inspiring Together, Infinitely에서 이름을 딴 AI 채팅 크롬 확장 프로그램입니다. 실시간 보이스 채팅, 스크린샷, 코드 지원 등을 제공합니다.",
      techStack: [
        "Java",
        "Spring Boot",
        "JPA",
        "MySQL",
        "OpenAPI (AI 연동)",
        "WebSocket (실시간 채팅)",
        "JavaScript",
        "HTML",
        "CSS",
        "Chrome Extension API",
      ],
      teamComposition: ["총 2명 (프론트엔드 1명, 백엔드 1명)"],
      tasks: [
        {
          title: "AI 채팅 인터페이스 (다크모드 지원)",
          items: [
            "실시간 AI 응답 처리",
            "스크린샷, 텍스트, 음성 입력 방식 지원",
            "다크모드 UI/UX 디자인",
          ],
          imageUrl: "/ziti-chat-dark.png",
        },
        {
          title: "코드 블록 지원 기능",
          items: [
            "AI가 생성한 코드 블록 표시",
            "코드 복사 기능 제공",
          ],
          imageUrl: "/ziti-code-block.png",
        },
        {
          title: "Chrome 확장 프로그램 연동",
          items: [
            "브라우저 사이드바 형태로 UI 제공",
            "현재 웹페이지 컨텍스트 활용 (스크린샷 등)",
          ],
          imageUrl: "/ziti-chrome-extension-v2.png",
        },
        {
          title: "실시간 보이스 채팅 기능",
          items: [
            "음성 입력으로 AI에 질의",
            "음성 답변 STT/TTS 연동 (예정)",
          ],
        },
      ],
      liveUrl: "https://www.youtube.com/watch?v=8i6-xsto214",
    },
    {
      id: "haru-kkeut",
      name: "하루의끝",
      shortDescription: "일기 작성 및 공유 플랫폼",
      type: "personal",
      icon: "📔",
      imageUrl: "/placeholder.svg?width=400&height=300&text=하루의끝", // Placeholder, will be updated
      tags: [
        "AWS EC2",
        "AWS RDS",
        "AWS S3",
        "Docker",
        "GitHub",
        "GitKraken",
        "Java",
        "JPA",
        "JWT",
        "MySQL",
        "Redis",
        "SMTP",
        "Spring Security",
        "SpringBoot",
        "Swagger",
      ],
      role: "BackEnd, PM",
      figmaUrl: "https://www.figma.com/file/zOygaz7oMUqTZvNX1Icvf6/하루의-끝?t=6ESJjQNiL7GPnxpd-0",
      githubUrl: "https://github.com/TodayIsDiary",
      notionUrl: "https://www.notion.so/c684c270c2b14ae7ae4a8e397efa740e?pvs=21",
    },
    {
      id: "mbook",
      name: "엠북(MBOOK)",
      shortDescription: "중고 도서 거래 및 독서 커뮤니티 앱", // Placeholder, will be updated
      type: "personal",
      icon: "📚",
      imageUrl: "/mbook-main.jpg", // Placeholder, will be updated
      tags: [
        // Placeholder, will be updated
        "AWS EC2",
        "AWS RDS",
        "AWS S3",
        "Docker",
        "GitHub",
        "GitKraken",
        "Java",
        "JPA",
        "JWT",
        "MySQL",
        "Redis",
        "SMTP",
        "STOMP",
        "Spring Security",
        "Socket",
        "SpringBoot",
        "Swagger",
      ],
      role: "BackEnd", // Placeholder, will be updated
      figmaUrl: "https://www.figma.com/file/twL3HuKwnLICwh2WNXkDxV/22회-앱잼?node-id=0%3A1&t=1NpEgPslWaFnxBto-0",
      githubUrl: "https://github.com/MBook-APPJAM",
      notionUrl: "https://www.notion.so/18c136345fb8458bbaeda81b846e94e2?pvs=21",
    },
    {
      id: "deconhub",
      name: "DECONHUB (대회&스터디APP)",
      shortDescription:
        "중고등학생 개발자들이 대회를 찾아 참여하고, 스터디로 함께 실력을 키우는 서비스입니다.",
      type: "personal",
      icon: "🏆",
      imageUrl: "/deconhub-banner.svg",
      tags: [
        "AWS EC2",
        "AWS RDS",
        "AWS S3",
        "Docker",
        "GitHub",
        "GitKraken",
        "Java",
        "JPA",
        "JWT",
        "MySQL",
        "Redis",
        "SMTP",
        "Spring Security",
        "SpringBoot",
        "Swagger",
      ],
      period: "2022.09.18",
      role: "BackEnd (API 개발 기여도 90%)",
      overview:
        "중고등학생 개발자를 위한 대회·스터디 플랫폼입니다. 백엔드를 맡아 대회 카테고리별 필터와 Q&A를 구현하고 Swagger로 API를 문서화했습니다. 서버 배포 환경에서 Redis를 연동할 때 생긴 보호 모드 문제를 해결하고 실서버에 배포했습니다.",
      techStack: [
        "Java",
        "SpringBoot",
        "JPA",
        "MySQL",
        "JWT",
        "Spring Security",
        "Redis",
        "SMTP",
        "Swagger",
        "AWS EC2",
        "AWS RDS",
        "AWS S3",
        "Docker",
        "Git",
        "GitHub",
        "GitKraken",
      ],
      teamComposition: ["총 4명 (프론트엔드, 백엔드, 안드로이드, 디자인)", "본인: 백엔드 (API 개발 기여도 90%)"],
      tasks: [
        {
          title: "대회 카테고리별 필터링 기능 구현",
          items: [
            "분야별로 대회를 골라 보는 필터 구현",
          ],
        },
        {
          title: "대회 Q&A 기능 개발",
          items: [
            "대회 관련 Q&A 게시판 구현",
          ],
        },
        {
          title: "Swagger API 문서화",
          items: [
            "이미지 관련 부분을 제외한 API 명세 대부분 직접 작성 및 관리",
          ],
          imageUrl: "/deconhub-swagger-main-v2.png",
        },
      ],
      achievements: [
        "Facade Pattern, CustomException 도입 등으로 코드 개선",
      ],
      figmaUrl: "https://www.figma.com/file/EMKMUB7Ha5sDB0kBtkaHR1/%F0%9F%97%A1%EF%B8%8F-DECONHUB?t=kV8Vf2uSoCJjJHTy-0",
      githubUrl: "https://github.com/DSM-DECONHUB",
      notionUrl: undefined,
    },
    {
      id: "mm-project", // This project will be updated by the map function below
      name: "MM Project",
      shortDescription: "동아리 프로젝트 관리 및 협업 도구",
      type: "personal",
      icon: "🛠️",
      imageUrl: "/placeholder.svg?width=400&height=300&text=MM+Project",
      tags: [
        "AWS EC2",
        "AWS RDS",
        "Docker",
        "GitHub",
        "GitKraken",
        "JPA",
        "JWT",
        "MySQL",
        "OAuth2.0",
        "Spring Security",
        "SpringBoot",
      ],
      role: "BackEnd",
      figmaUrl: "https://www.figma.com/file/G7Q8I4a1iCKv45qGrSpqCO/Club-Project?node-id=0%3A1&t=beQABKWXOHdQ37Ti-0",
      githubUrl: "https://github.com/DSM-MM",
      notionUrl: "노션 비공개",
    },
    {
      id: "openapi-travel",
      name: "OpenAPI를 이용한 나만의 여행 리스트 서비스",
      shortDescription: "Naver API로 여행지를 검색하고 관리하는 개인 서비스. JDBC에서 JPA로 리팩토링.",
      type: "personal",
      icon: "✈️",
      imageUrl: "/openapi-travel-list.png",
      tags: ["Java", "Spring Boot", "JPA", "H2 DB", "Naver API", "Thymeleaf", "HTML", "CSS", "JavaScript"],
      period: "2022.04 ~ 2022.05",
      role: "BackEnd, FrontEnd (개인 프로젝트)",
      githubUrl: "https://github.com/beargame123/naverApiProject",
      overview:
        "강의에서 JDBC로 구현했던 Naver API 지역 검색과 여행지 관리 기능을 JPA로 개선하고, 개인 프로젝트로 발전시킨 서비스입니다. 사용자는 지역 정보를 검색하고, 원하는 장소를 위시리스트에 추가하거나 방문 기록을 관리할 수 있습니다.",
      techStack: [
        "Java",
        "Spring Boot",
        "Spring Data JPA",
        "H2 Database",
        "Naver Maps API",
        "Thymeleaf",
        "HTML",
        "CSS",
        "JavaScript",
      ],
      teamComposition: ["개인 프로젝트 (1인 개발)"],
      tasks: [
        {
          title: "Naver 지역 검색 API 연동 및 여행지 관리",
          items: [
            "Naver API로 지역과 장소 정보 검색 기능 구현",
            "검색한 장소를 위시리스트에 추가/삭제하고 방문 여부와 방문일자를 기록",
            "장소 상세 정보(주소, 카테고리 등) 표시",
          ],
          imageUrl: "/openapi-travel-list.png",
        },
        {
          title: "백엔드 리팩토링 (JDBC to JPA)",
          items: [
            "기존 JDBC 데이터 접근 로직을 Spring Data JPA로 전환",
            "엔티티 설계 및 리포지토리 구현",
          ],
        },
      ],
    },
    {
      id: "mbtogether",
      name: "MBTogether",
      shortDescription:
        "MBTI를 이용한 소셜 매칭 및 커뮤니티 서비스. Spring Security 설정과 댓글, 마이페이지 API 개발 등을 맡은 팀 프로젝트.",
      type: "personal",
      icon: "🧑‍🤝‍🧑",
      imageUrl: "/mbtogether-logo.svg",
      tags: ["Java", "Spring Boot", "Spring Security", "JPA", "H2 DB", "Git", "GitHub", "GitKraken"],
      period: "2022.12 ~ 2023.03",
      role: "BackEnd",
      githubUrl: "https://github.com/MBTogether",
      notionUrl: "https://north-steam-d62.notion.site/MBTogether-8cbe22705ddf4adb9253bb426364b005",
      figmaUrl: "https://www.figma.com/file/G7Q8I4a1iCKv45qGrSpqCO/Club-Project?t=d3SrB4zolTK9IUPm-0",
      overview:
        "10~20대 사이에서 유행한 MBTI를 이용한 커뮤니티 팀 프로젝트입니다. Django를 쓰다가 Spring을 처음 접했고, Spring Security 설정과 댓글, 마이페이지 API 개발 등을 맡았습니다.",
      techStack: ["Java", "Spring Boot", "Spring Security", "JPA", "H2 Database", "Git", "GitHub", "GitKraken"],
      teamComposition: ["팀 프로젝트 (총 9명: 백엔드 5, 프론트엔드 4, 디자인 협업)", "본인: 백엔드 (기여도 35%)"],
      tasks: [
        { title: "Spring Security 설정", items: ["프로젝트 보안을 위한 Spring Security Config 구성"] },
        { title: "댓글 기능 개발", items: ["댓글 CRUD API 구현", "댓글 좋아요 기능 개발"] },
        { title: "마이페이지 기능 개발", items: ["사용자 정보 조회 및 수정 API 개발"] },
      ],
    },
  ],
  flagshipIds: ["zeroset", "dadok", "imott", "devdeck"],
  education: [
    { institution: "한양사이버대학교", degree: "응용소프트웨어공학과", period: "2024.02 ~ 현재", status: "재학 중" },
    { institution: "대덕SW마이스터고", degree: "소프트웨어개발학과", period: "2020.03 ~ 2024.01.12", status: "졸업" },
  ],
  awards: [{ name: "앱잼 장려상", date: "2022.12.17", project: "MBOOK" }],
  certifications: [{ name: "정보처리기능사" }, { name: "정보기기운용기능사" }, { name: "스크래치자격증" }],
}

export const portfolioData: PortfolioData = {
  ...basePortfolioData,
  personalProjects: basePortfolioData.personalProjects.map((p) => {
    if (p.id === "haru-kkeut") {
      return {
        ...p,
        name: "하루의끝",
        shortDescription: "새벽 감성 일기 커뮤니티 앱. SNS 로그인, 댓글 시스템, 어드민 기능을 개발하고 PM을 맡음.",
        imageUrl: "/haru-kkeut-banner.jpeg",
        tags: [
          "Java",
          "SpringBoot",
          "JPA",
          "MySQL",
          "JWT",
          "Spring Security",
          "Redis",
          "SMTP",
          "Swagger",
          "AWS EC2",
          "AWS RDS",
          "AWS S3",
          "Docker",
          "Git",
          "GitHub",
          "GitKraken",
          "WebClient",
        ],
        period: "2022.10.06 ~ 2023.03",
        role: "BackEnd, PM (API 개발 기여도 100%)",
        overview:
          "밤이나 새벽에 일기를 쓰는 사용자를 위한 커뮤니티 앱 하루의끝에서 백엔드 개발과 PM을 맡았습니다. SNS 간편 로그인과 중첩 댓글, 좋아요, 신고, 어드민 페이지 등을 개발했습니다. 진행 중에는 프론트엔드 요구에 맞춰 OAuth2.0 구현 방식을 바꾸고, RestTemplate을 WebClient로 리팩토링했습니다. PM은 이 프로젝트에서 처음 맡았고, 회의를 주관하며 프로젝트 방향을 잡았습니다.",
        techStack: [
          "Java",
          "SpringBoot",
          "JPA",
          "MySQL",
          "JWT",
          "Spring Security",
          "Redis",
          "SMTP",
          "Swagger",
          "WebClient",
          "AWS EC2",
          "AWS RDS",
          "AWS S3",
          "Docker",
        ],
        teamComposition: ["총 4명 (프론트엔드, 백엔드(본인), 안드로이드, 디자인)"],
        tasks: [
          {
            title: "SNS 간편 로그인 및 OAuth 리팩토링",
            items: [
              "Kakao/Google OAuth OpenAPI를 직접 연동하고 RestTemplate을 WebClient로 리팩토링",
              "프론트엔드 요구사항에 맞춰 OAuth2.0 구현 방식 변경",
            ],
            imageUrl: "/haru-kkeut-oauth-refactor.png",
          },
          {
            title: "댓글/대댓글 기능 개발",
            items: [
              "origin_chat, origin_chat_id, reply_chat_id로 중첩 댓글 구조를 설계",
              "댓글, 대댓글, 대대댓글 기능 구현",
              "좋아요 및 신고 기능 연동",
            ],
            imageUrl: "/haru-kkeut-db-comments-v2.png",
          },
          {
            title: "어드민 페이지 개발",
            items: [
              "사용자 및 게시글 관리를 위한 어드민 페이지 개발",
            ],
          },
        ],
      }
    }
    if (p.id === "mm-project") {
      return {
        ...p,
        name: "MM Project",
        shortDescription: "멘토링으로 실력을 키우고 프로젝트 경험을 쌓는 플랫폼. SNS/자체 로그인, 마이페이지 API 개발.",
        imageUrl: "/mm-project-banner.png",
        tags: [
          "SpringBoot",
          "JPA",
          "MySQL",
          "JWT",
          "Spring Security",
          "OAuth2.0",
          "AWS EC2",
          "AWS RDS",
          "Docker",
          "Git",
          "GitHub",
          "GitKraken",
        ],
        period: "2022.06 ~ 2022.09",
        role: "BackEnd (기여도 60%)",
        overview:
          "멘토링으로 실력을 키우고 프로젝트 경험을 쌓을 수 있는 서비스입니다. 백엔드 개발자로 SNS/자체 로그인과 마이페이지 API 등을 개발하고, API 명세 작성과 관리도 맡았습니다. OAuth2.0은 이 프로젝트에서 새로 배워 적용했습니다.",
        techStack: [
          "SpringBoot",
          "JPA",
          "MySQL",
          "JWT",
          "Spring Security",
          "OAuth2.0",
          "AWS EC2",
          "AWS RDS",
          "Docker",
          "Git",
          "GitHub",
          "GitKraken",
        ],
        teamComposition: [
          "백엔드 2명, 프론트엔드 3명, PM 1명, 디자인 1명",
        ],
        tasks: [
          {
            title: "사용자 인증 시스템 개발 (SNS/자체 로그인, 회원가입)",
            items: [
              "Google OAuth 2.0으로 SNS 간편 로그인 구현",
              "이메일/비밀번호 자체 로그인과 회원가입 개발",
              "JWT로 인증 토큰 관리",
            ],
            imageUrl: "/mm-project-api-docs-v2.png",
          },
          {
            title: "마이페이지 기능 개발",
            items: [
              "사용자 정보 조회 및 수정 API 개발",
              "비밀번호 변경 API 개발",
            ],
            imageUrl: "/mm-project-api-docs-v2.png",
          },
          {
            title: "멘토 목록 및 프로필 기능 (API 지원)",
            items: [
              "멘토링을 위한 멘토 목록 조회 API",
              "멘토 프로필 상세 정보 API",
            ],
            imageUrl: "/mm-project-mentor-list.png",
          },
        ],
        achievements: [
          "프론트엔드와 API를 연동하며 CORS 처리 등을 맡음",
        ],
      }
    }
    if (p.id === "mbook") {
      return {
        ...p,
        name: "엠북(MBOOK)",
        shortDescription: "태그로 영화, 책 등의 작품을 추천받고 리뷰 공유와 그룹 채팅을 하는 커뮤니티 플랫폼. 앱잼 해커톤 장려상 수상",
        imageUrl: "/mbook-main.jpg", // CHANGED: Using logo for testing
        tags: [
          "Java",
          "SpringBoot",
          "JPA",
          "MySQL",
          "JWT",
          "Spring Security",
          "Redis",
          "SMTP",
          "STOMP",
          "Socket",
          "Swagger",
          "AWS EC2",
          "AWS RDS",
          "AWS S3",
          "Docker",
          "Git",
          "GitHub",
          "GitKraken",
        ],
        period: "2022.12.17 ~ 2022.12.18 (해커톤)",
        role: "BackEnd (API 개발 및 서버 세팅)",
        overview:
          "MBOOK은 시간, 날씨 같은 태그로 영화나 책을 추천받고, 리뷰를 공유하고 그룹 채팅을 하는 커뮤니티 플랫폼입니다. 앱잼 해커톤에 백엔드 개발자로 참여해 서버 초기 세팅과 북마크, 리뷰, 사용자 인증 등 주요 API 개발을 맡았습니다.",
        techStack: [
          "Java",
          "SpringBoot",
          "JPA",
          "MySQL",
          "JWT",
          "Spring Security",
          "Redis",
          "SMTP",
          "STOMP",
          "Socket",
          "Swagger",
          "AWS EC2",
          "AWS RDS",
          "AWS S3",
          "Docker",
        ],
        teamComposition: ["총 5명 (프론트엔드(RN) 1명, 백엔드 2명(본인 포함), 디자인 1명, 기획 1명)"],
        tasks: [
          {
            title: "서버 초기 세팅 및 API 개발",
            items: [
              "Spring Boot 프로젝트 초기 환경 설정",
              "북마크, 리뷰, 태그 CRUD API와 로그인, 회원가입, 마이페이지 API 개발",
              "S3 연동 이미지 업로드 구현",
            ],
          },
          {
            title: "API 문서화 (Swagger)",
            items: [
              "채팅 기능을 제외한 대부분의 API 명세 작성 및 관리",
            ],
          },
          {
            title: "수상 이미지",
            items: [
              "앱잼 장려상 수상",
            ],
            imageUrl: "/mbook-award.jpg",
          },
        ],
        achievements: [
          "앱잼 해커톤 장려상 수상 (팀 프로젝트)",
          "북마크 ID와 영화 ID가 맞지 않던 DB 관계 설정 오류를 ManyToOne/OneToMany 재설정으로 해결",
        ],
        liveUrl: "https://youtu.be/7xy7R073VuE",
      }
    }
    return p
  }),
}
