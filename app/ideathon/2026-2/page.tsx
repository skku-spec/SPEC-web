import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, ExternalLink, Info, MapPin } from "lucide-react";
import IdeathonPartnersFaqSection, { type IdeathonFaqItem, type IdeathonPartner } from "../IdeathonPartnersFaqSection";
import { TimetableColumn, type TimetableItem } from "../IdeathonScheduleSection";

export const metadata: Metadata = {
  title: "SPEC 5기 아이디어톤 (2026 하반기) | SPEC",
  description:
    "2026.12.27 (일) 13:00 - 20:00, ZUZU Space (대륭서초타워). 창업가 토크, 팀별 아이디에이션, IR 피칭으로 이어지는 SPEC 5기 아이디어톤",
};

/*
 * Colors come from the official SPEC 5기 ideathon poster (orange -> mint -> teal).
 * The mint/teal/sand tones are outside the closed design-system palette on purpose and are
 * used only on this event page: section backgrounds alternate sand / mint tint, and the
 * hero and schedule sections blend orange + teal + mint glows over sand.
 */
const POSTER_TEAL = "#12a8a3";
const POSTER_MINT = "#8fd3bf";
const POSTER_SAND = "#efe6da";

const GRAIN_TEXTURE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.6'/%3E%3C/svg%3E\")";

const HERO_FACTS = [
  { label: "DATE", value: "2026.12.27 (일)" },
  { label: "TIME", value: "13:00 – 20:00" },
  { label: "VENUE", value: "ZUZU Space · 대륭서초타워" },
  { label: "HOST", value: "SPEC × ZUZU" },
] as const;

const TIMETABLE: readonly TimetableItem[] = [
  { time: "13:00 ~ 14:00", programs: ["오프닝"], details: ["행사 소개"] },
  { time: "14:00 ~ 15:00", programs: ["창업가 토크"], details: ["이흥규 대표 (㈜라이폴리)"] },
  { time: "15:00 ~ 19:00", programs: ["아이디에이션"], details: ["팀별 활동", "중간에 식사 제공"] },
  { time: "19:00 ~ 19:30", programs: ["팀별 IR 피칭"], details: ["팀별 발표"] },
  { time: "19:30 ~ 20:00", programs: ["마무리"], details: ["사진 촬영, 공지 사항 안내"] },
];

const SPEAKER = {
  name: "이흥규",
  headline: "㈜라이폴리 공동창업자·대표이사",
  roles: [
    "現 ㈜라이폴리 공동창업자·대표이사",
    "前 한국물류데이터㈜ 공동창업자·최고기술이사",
    "하나증권 AI 강의 및 컨설턴트",
    "성균관대학교 창업지원단 업무 자동화 강사",
  ],
  achievements: [
    "2025 카카오임팩트·브라이언임팩트 AI TOP 100 Finalist",
    "2024·2022 학생창업유망팀 300 선정 및 교육부장관 인증",
    "2023 K-Startup Silicon Valley Dream Challenge 최종 선정",
    "2023 Innovation Leaders Summit Tokyo 스타트업 피처 선정",
    "2023 성균관대학교 창업중심대학 사업화 지원 대상 선정",
    "2022 U300 모의투자대회 전국 3위 및 경기·인천 권역 1위",
  ],
  education: "성균관대학교 융합생명공학과·인공지능융합전공 재학",
  links: [
    { label: "개인 웹사이트", href: "https://heungkyulee.dev" },
    { label: "네이버 인물 검색", href: "https://naver.me/5Vx7Yf4J" },
  ],
} as const;

const PARTNERS: readonly IdeathonPartner[] = [
  {
    name: "ZUZU",
    category: "공식 후원사",
    role: "스타트업 법인 운영 플랫폼 · 운영사 ㈜코드박스",
    href: "https://zuzu.network",
    linkLabel: "공식 웹사이트",
    description:
      "스타트업이 법인을 세우고 키우는 과정에서 필요한 주주·지분 관리를 한곳에서 해결하는 플랫폼입니다. 이번 아이디어톤은 대륭서초타워의 ZUZU Space에서 열립니다.",
    highlights: [
      "주주명부·지분 구조(캡테이블) 관리",
      "스톡옵션 부여와 권리자 관리",
      "투자 계약, 주주총회·이사회 문서 작성",
      "Npay와 함께 스타트업·투자자 연결 프로그램 운영",
    ],
    image: { src: "/images/logos/zuzu-symbol.png", alt: "ZUZU", width: 56, height: 56, className: "h-14 w-14 object-contain" },
  },
  {
    name: "이흥규 대표",
    category: "창업가 토크 연사",
    role: "㈜라이폴리 공동창업자·대표이사 · AX 컨설턴트",
    href: "https://heungkyulee.dev",
    linkLabel: "개인 웹사이트",
    description:
      "회사의 일을 AI로 다시 설계하는 AX(AI 전환) 컨설턴트입니다. 모델을 고르기 전에 데이터 흐름과 책임 구조부터 설계하며, 콘텐츠 40편에 6개월 걸리던 제작을 한 편 20분으로 줄였습니다.",
    highlights: [
      "前 한국물류데이터㈜ 공동창업자·최고기술이사",
      "하나증권 AI 강의·컨설팅, 성균관대학교 창업지원단 업무 자동화 강의",
      "실리콘밸리 Plug and Play, 도쿄 ILS, AI TOP 100 본선 무대",
      "AI 동료 서비스 Foli 개발 중",
    ],
    image: { src: "/images/logos/heungkyu.jpeg", alt: "이흥규 대표", width: 64, height: 64, className: "object-cover object-top h-16 w-16 rounded-full border border-[#ddd9cc]" },
  },
];

const FAQ_ITEMS: readonly IdeathonFaqItem[] = [
  {
    question: "아이디어톤 참여 대상은 어떻게 되나요?",
    answer: "SPEC 5기 러너와 프러너가 함께 참여합니다.",
  },
  {
    question: "행사는 며칠 동안 진행되나요?",
    answer: "12월 27일(일) 13:00부터 20:00까지, 하루 동안 진행되는 당일 행사입니다.",
  },
  {
    question: "행사 장소는 어디인가요?",
    answer: "대륭서초타워에 있는 ZUZU Space에서 진행됩니다.",
  },
  {
    question: "식사가 제공되나요?",
    answer: "네, 15:00부터 19:00까지 진행되는 아이디에이션 세션 중간에 식사가 제공됩니다.",
  },
];

/*
 * Gradient is used only as bookends (hero at the top, this band at the bottom); the sections in
 * between are flat color blocks so the gradient keeps its impact.
 */
function ClosingBand() {
  return (
    <section className="relative isolate w-full overflow-hidden" style={{ backgroundColor: POSTER_SAND }}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute -left-[15%] -top-[60%] h-[900px] w-[900px] rounded-full opacity-90 blur-[90px]"
          style={{ background: "radial-gradient(circle, #FF6C0F 0%, rgba(255,108,15,0) 65%)" }}
        />
        <div
          className="absolute -bottom-[70%] -right-[15%] h-[1000px] w-[1000px] rounded-full opacity-95 blur-[90px]"
          style={{ background: `radial-gradient(circle, ${POSTER_TEAL} 0%, rgba(18,168,163,0) 65%)` }}
        />
        <div
          className="absolute left-[35%] top-[10%] h-[600px] w-[600px] rounded-full opacity-80 blur-[80px]"
          style={{ background: `radial-gradient(circle, ${POSTER_MINT} 0%, rgba(143,211,191,0) 70%)` }}
        />
        <div className="absolute inset-0 opacity-[0.35] mix-blend-multiply" style={{ backgroundImage: GRAIN_TEXTURE }} />
      </div>
      <div className="mx-auto flex max-w-[960px] flex-col items-center px-6 py-20 text-center md:py-28">
        <p className="font-['Pretendard',sans-serif] text-[clamp(2.5rem,8vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-[#16140f]">
          SEE YOU ON 12.27
        </p>
        <p className="mt-5 font-['Pretendard',sans-serif] text-base font-semibold text-[#16140f]/80 md:text-lg">
          2026.12.27 (일) 13:00 – 20:00 · ZUZU Space
        </p>
        <Link
          href="/ideathon/2026-1"
          className="mt-10 inline-flex items-center gap-1.5 font-['Pretendard',sans-serif] text-sm font-semibold text-[#16140f]/70 transition-colors hover:text-[#16140f]"
        >
          지난 아이디어톤 보기 (2026 상반기 · SPEC 4기)
          <ArrowRight className="h-4 w-4" strokeWidth={2} />
        </Link>
      </div>
    </section>
  );
}

function IdeathonHero() {
  return (
    <section
      aria-labelledby="ideathon-2026-2-title"
      className="relative isolate w-full overflow-hidden text-[#16140f]"
      style={{ backgroundColor: POSTER_SAND }}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="ideathon-blob-a absolute -bottom-[25%] -left-[20%] h-[75vmax] w-[75vmax] rounded-full opacity-90 blur-[90px]"
          style={{ background: "radial-gradient(circle, #FF6C0F 0%, rgba(255,108,15,0) 68%)" }}
        />
        <div
          className="ideathon-blob-b absolute -right-[22%] -top-[30%] h-[80vmax] w-[80vmax] rounded-full opacity-95 blur-[90px]"
          style={{ background: `radial-gradient(circle, ${POSTER_TEAL} 0%, rgba(18,168,163,0) 66%)` }}
        />
        <div
          className="ideathon-blob-c absolute left-[30%] top-[15%] h-[50vmax] w-[50vmax] rounded-full opacity-80 blur-[80px]"
          style={{ background: `radial-gradient(circle, ${POSTER_MINT} 0%, rgba(143,211,191,0) 70%)` }}
        />
        <div className="absolute inset-0 opacity-[0.35] mix-blend-multiply" style={{ backgroundImage: GRAIN_TEXTURE }} />
      </div>

      <div className="mx-auto flex min-h-[calc(100dvh-64px)] max-w-[1200px] flex-col px-6 pb-8 pt-8 md:pb-10 md:pt-10">
        <div className="flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logos/spec-wordmark.svg" alt="SPEC" className="h-6 w-auto md:h-7" />
          <span aria-hidden="true" className="font-['Pretendard',sans-serif] text-xs text-[#16140f]/50">
            ×
          </span>
          <span className="flex items-center gap-1.5 font-['Pretendard',sans-serif] text-xl font-semibold tracking-tight md:text-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logos/zuzu-symbol.png" alt="" className="h-6 w-auto md:h-7" />
            ZUZU
          </span>
        </div>

        <div className="relative flex flex-1 flex-col justify-center py-12 md:py-16">
          <p className="font-['Pretendard',sans-serif] text-sm font-semibold tracking-[0.2em] text-[#16140f]/70 md:text-base">
            SPEC 5TH IDEATHON
          </p>
          <h1
            id="ideathon-2026-2-title"
            className="mt-3 font-['Pretendard',sans-serif] text-[clamp(4rem,16.5vw,14.5rem)] font-black leading-[0.82] tracking-[-0.055em]"
          >
            IDEATHON
            <span className="sr-only"> 2026 · SPEC 5기 아이디어톤</span>
          </h1>

          <p
            aria-hidden="true"
            className="mt-6 font-['Pretendard',sans-serif] text-[clamp(3.5rem,12vw,10.5rem)] font-black leading-[0.85] tracking-[-0.05em] text-transparent [-webkit-text-stroke:1.5px_#16140f] md:mt-4 md:[-webkit-text-stroke:2px_#16140f]"
          >
            2026
          </p>

          <p
            aria-hidden="true"
            className="absolute right-0 top-1/2 hidden -translate-y-1/2 font-['Pretendard',sans-serif] text-xs font-semibold tracking-[0.3em] text-[#16140f]/70 [writing-mode:vertical-rl] lg:block"
          >
            12.27 SUN — ZUZU SPACE
          </p>
        </div>

        <div className="flex items-end gap-6">
          <dl className="grid flex-1 grid-cols-2 gap-x-6 gap-y-4 border-t border-[#16140f]/25 pt-5 md:grid-cols-4">
            {HERO_FACTS.map((fact) => (
              <div key={fact.label}>
                <dt className="font-['Pretendard',sans-serif] text-xs font-semibold tracking-[0.15em] text-[#16140f]/55">{fact.label}</dt>
                <dd className="mt-1 font-['Pretendard',sans-serif] text-sm font-semibold md:text-base">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <a href="#intro" className="hidden flex-col items-center gap-2 pb-1 md:flex" aria-label="아래로 스크롤">
            <span className="font-['Pretendard',sans-serif] text-[11px] font-semibold tracking-[0.25em] text-[#16140f]/60 [writing-mode:vertical-rl]">
              SCROLL
            </span>
            <span className="relative block h-14 w-px overflow-hidden bg-[#16140f]/15">
              <span className="ideathon-scroll-cue absolute inset-0 block bg-[#16140f]" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

function IntroSection() {
  return (
    <section id="intro" className="relative w-full bg-white py-16 md:py-24">
      <div className="relative z-10 mx-auto max-w-[960px] px-6">
        <div className="mx-auto flex max-w-[720px] flex-col items-center gap-10 text-center">
          <h2 className="font-['Pretendard',sans-serif] text-3xl font-semibold uppercase tracking-tight text-[#16140f] md:text-4xl">
            ONE DAY.
            <br />
            <span className="text-[#FF6C0F]">FROM IDEA TO PITCH.</span>
          </h2>
          <div className="w-full rounded-lg border border-[#ddd9cc] bg-white p-6">
            <p className="mb-6 font-['Pretendard',sans-serif] text-[18px] font-medium leading-[1.8] text-[#16140f]">
              SPEC 5기 아이디어톤은 러너와 프러너가 한자리에 모여, 창업가의 실전 이야기를 듣고 팀별로 아이디어를 구체화해 IR 피칭까지 마치는 하루 몰입형 프로그램입니다.
            </p>
            <p className="font-['Pretendard',sans-serif] text-base leading-[1.8] text-[#4a4a40]">
              13시 오프닝부터 20시 마무리까지 이어지며, 4시간 동안의 팀별 아이디에이션 중간에는 식사가 제공됩니다. 마지막에는 각 팀이 하루 동안 다듬은 아이디어를 IR 형식으로 발표합니다.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-[#ddd9cc] bg-white p-5">
                <h4 className="mb-2 font-['Pretendard',sans-serif] text-sm font-semibold text-[#16140f]">창업가 토크</h4>
                <p className="font-['Pretendard',sans-serif] text-xs leading-relaxed text-[#6b6b5e]">
                  직접 회사를 세우고 키워 온 창업가에게 실전 경험을 듣습니다.
                </p>
              </div>
              <div className="rounded-lg border border-[#ddd9cc] bg-white p-5">
                <h4 className="mb-2 font-['Pretendard',sans-serif] text-sm font-semibold text-[#16140f]">아이디에이션 & IR 피칭</h4>
                <p className="font-['Pretendard',sans-serif] text-xs leading-relaxed text-[#6b6b5e]">
                  팀별로 문제를 정의하고 아이디어를 구체화한 뒤, IR 형식으로 발표합니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SpeakerCard() {
  return (
    <div>
      <h4 className="mb-6 flex items-center justify-center gap-2 font-['Pretendard',sans-serif] text-lg font-semibold text-[#FF6C0F]">
        <span className="rounded bg-[#FF6C0F]/20 px-2 py-0.5 text-xs font-semibold">Speaker</span>
        창업가 토크
      </h4>
      <div className="rounded-lg border border-[#FF6C0F]/20 bg-white p-5 text-center">
        <div className="flex flex-col items-center gap-3">
          <Image
            src="/images/logos/heungkyu.jpeg"
            alt={SPEAKER.name}
            width={64}
            height={64}
            className="h-16 w-16 shrink-0 rounded-full border border-[#ddd9cc] object-cover object-top"
          />
          <div>
            <p className="font-['Pretendard',sans-serif] text-base font-semibold text-[#16140f]">{SPEAKER.name}</p>
            <p className="font-['Pretendard',sans-serif] text-xs text-[#6b6b5e]">{SPEAKER.headline}</p>
          </div>
        </div>
        <ul className="mt-5 space-y-1">
          {SPEAKER.roles.map((item) => (
            <li key={item} className="font-['Pretendard',sans-serif] text-sm font-semibold text-[#16140f]">
              {item}
            </li>
          ))}
        </ul>
        <ul className="mt-4 space-y-1 border-t border-[#ece8db] pt-4">
          {SPEAKER.achievements.map((item) => (
            <li key={item} className="font-['Pretendard',sans-serif] text-xs leading-relaxed text-[#4a4a40]">
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-4 font-['Pretendard',sans-serif] text-xs text-[#6b6b5e]">{SPEAKER.education}</p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {SPEAKER.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[#ddd9cc] bg-white px-3 font-['Pretendard',sans-serif] text-xs font-medium text-[#16140f] transition-colors hover:border-[#FF6C0F] hover:text-[#FF6C0F]"
            >
              {link.label}
              <ExternalLink className="h-3.5 w-3.5" strokeWidth={2} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

function ScheduleSection() {
  return (
    <section id="schedule" className="relative w-full overflow-hidden" style={{ backgroundColor: "#FFF0E5" }}>
      <div id="timetable" className="relative z-10 mx-auto max-w-[960px] px-6 pt-16 md:pt-24">
        <div className="mb-12 text-center">
          <h2 className="font-['Pretendard',sans-serif] text-3xl font-bold tracking-tight text-[#16140f] sm:text-4xl">
            SCHEDULE & VENUE
          </h2>
          <p className="mt-3 font-['Pretendard',sans-serif] text-base text-[#4a4a40]">
            SPEC 5기 아이디어톤의 하루 일정과 오시는 길
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="flex flex-col items-center gap-4 rounded-lg border border-[#FF6C0F]/20 bg-white p-6 text-center">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#FF6C0F] text-white">
              <Calendar className="h-5 w-5" />
            </div>
            <div>
              <h3 className="mb-1 font-['Pretendard',sans-serif] text-lg font-semibold text-[#16140f]">EVENT DATE</h3>
              <p className="mb-1 font-['Pretendard',sans-serif] text-[15px] font-bold text-[#16140f]">2026.12.27 (일) 13:00 - 20:00</p>
              <p className="font-['Pretendard',sans-serif] text-sm text-[#4a4a40]">
                오프닝부터 IR 피칭까지 하루 동안 진행되는 몰입형 프로그램입니다.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-4 rounded-lg border border-[#FF6C0F]/20 bg-white p-6 text-center">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#FF6C0F] text-white">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <h3 className="mb-1 font-['Pretendard',sans-serif] text-lg font-semibold text-[#16140f]">VENUE</h3>
              <p className="mb-1 font-['Pretendard',sans-serif] text-[15px] font-bold text-[#16140f]">ZUZU Space</p>
              <p className="font-['Pretendard',sans-serif] text-sm text-[#4a4a40]">대륭서초타워</p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-12 max-w-[960px] px-6 pb-16 md:pb-24">
        <div className="space-y-6 rounded-lg border border-[#FF6C0F]/20 bg-white p-6">
          <h3 className="mb-6 border-b border-[#ece8db] pb-2 text-center font-['Pretendard',sans-serif] text-2xl font-bold text-[#16140f]">
            TIMETABLE
          </h3>

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
            <div className="flex flex-col items-center">
              <div className="w-fit">
                <TimetableColumn label="Day" date="12/27 (일)" items={TIMETABLE} tone="light" />
              </div>
              <div className="mt-8 flex w-full items-start justify-center gap-2.5 rounded-lg border border-[#ece8db] bg-[#fcfcf8] p-4">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6C0F]" />
                <p className="font-['Pretendard',sans-serif] text-xs leading-relaxed text-[#6b6b5e]">
                  세부 시간은 현장 상황에 따라 일부 조정될 수 있습니다.
                </p>
              </div>
            </div>
            <SpeakerCard />
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Ideathon2026SecondHalfPage() {
  return (
    <main className="relative min-h-screen flex-1 bg-white text-[#16140f]">
      <IdeathonHero />
      <IntroSection />
      <ScheduleSection />
      <IdeathonPartnersFaqSection
        partners={PARTNERS}
        partnersSubtitle="SPEC 5기 아이디어톤을 함께 만드는 파트너"
        faqItems={FAQ_ITEMS}
        partnersBgClassName="bg-[#8fd3bf]/20"
        partnerCardClassName="border border-white/80 bg-[#8fd3bf]/25 ring-1 ring-inset ring-white/50 backdrop-blur-xl"
        faqBgClassName="bg-white"
      />
      <ClosingBand />
    </main>
  );
}
