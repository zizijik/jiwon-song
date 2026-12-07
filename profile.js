// 홈페이지 내용은 이 파일만 고치면 됩니다.
// 문구는 { ko: "한글", en: "English" } 로 적고, 두 언어가 같으면 "글자" 하나만 적어도 됩니다.
// 빈 값("" 또는 [])으로 두면 해당 항목과 메뉴는 화면에서 숨겨집니다.
window.PROFILE = {
  name: { ko: "송지원", en: "Jiwon Song" },
  nameEn: "Jiwon Song",
  role: {
    ko: "국립공주대학교 기계자동차공학부 대학원생",
    en: "Graduate student, Department of Mechanical & Automotive Engineering, Kongju National University",
  },
  headline: {
    ko: "현재 상변화물질(PCM)⁠로 배터리의 열을 다루는 연구를 하고 있습니다.",
    en: "I am currently researching how to manage battery heat with phase change materials (PCM).",
  },
  photo: "photo.jpg",

  links: [
    { label: "GitHub", url: "https://github.com/zizijik" },
    { label: { ko: "이메일", en: "Email" }, url: "mailto:ssss20026@gmail.com" },
    { label: { ko: "카카오톡", en: "KakaoTalk" }, url: "https://qr.kakao.com/talk/BWMy6vxblTAb3rOdlJWIgcsblaM-" },
    // { label: "CV (PDF)", url: "cv.pdf" },
  ],

  lab: {
    name: "ATEL",
    fullName: "Advanced Thermal Energy Laboratory",
    url: "https://atel-lab.github.io/",
  },

  // projects, history 는 내용을 넣으면 화면에 나타납니다.
  projects: [
    // { title: { ko: "이름", en: "Name" }, period: "2026.03 ~ 2026.12", summary: { ko: "", en: "" }, tags: ["도구"], url: "" },
  ],
  history: [
    // { period: "2026", title: { ko: "학력 또는 경력", en: "" }, detail: { ko: "", en: "" } },
  ],
  achievements: [
    {
      period: "2026.06.26",
      title: { ko: "최우수상", en: "Top Excellence Prize" },
      detail: {
        ko: "다공성 금속을 통한 파라핀 열전달 성능이 향상된 패시브 쿨링 시스템",
        en: "Passive cooling system with paraffin heat transfer enhanced by porous metal",
      },
      org: {
        ko: "반도체특성화대학 캡스톤디자인 경진대회 본선, 한국전기전자재료학회",
        en: "Semiconductor Specialized University Capstone Design Competition (final round), The Korean Institute of Electrical and Electronic Material Engineers (KIEEME)",
      },
    },
    {
      period: "2026.05.11",
      title: { ko: "금상", en: "Gold Prize" },
      detail: {
        ko: "다공성 금속을 통한 파라핀 열전달 성능이 향상된 패시브 쿨링 시스템",
        en: "Passive cooling system with paraffin heat transfer enhanced by porous metal",
      },
      org: {
        ko: "반도체특성화대학 캡스톤디자인 경진대회 예선",
        en: "Semiconductor Specialized University Capstone Design Competition (preliminary round)",
      },
    },
    {
      period: "2025.06",
      title: { ko: "우수상", en: "Excellence Prize" },
      detail: { ko: "파라핀을 이용한 다공성 패시브 냉각 솔루션", en: "Porous passive cooling solution using paraffin" },
      org: {
        ko: "한국전기전자재료학회",
        en: "The Korean Institute of Electrical and Electronic Material Engineers (KIEEME)",
      },
    },
    {
      period: "2025.05",
      title: { ko: "동상", en: "Bronze Prize" },
      detail: { ko: "파라핀을 이용한 다공성 패시브 냉각 솔루션", en: "Porous passive cooling solution using paraffin" },
      org: { ko: "교내 경진대회", en: "University contest" },
    },
  ],
};
