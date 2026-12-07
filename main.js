const p = window.PROFILE;
const $ = (selector) => document.querySelector(selector);

function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.append(...both(text));
  if (className) node.className = className;
  return node;
}

// { ko, en } 값은 두 언어를 모두 넣어 두고 CSS로 하나만 보여 줌
function both(text) {
  if (typeof text !== "object" || text instanceof Node) return [text];
  return ["ko", "en"].map((lang) => {
    const span = document.createElement("span");
    span.dataset.l = lang;
    span.lang = lang;
    span.textContent = text[lang];
    return span;
  });
}

function linkList() {
  const list = el("ul", "", "links");
  for (const link of p.links) {
    const a = el("a", link.label);
    a.href = link.url;
    const li = el("li");
    li.append(a);
    list.append(li);
  }
  return list;
}

function section(id, title, content) {
  const wrap = el("section", "", "block");
  wrap.id = id;
  const body = el("div", "", "body");
  body.append(...content);
  wrap.append(el("h2", title), body);
  $("#content").append(wrap);
}

function rows(items) {
  const list = el("ol", "", "rows");
  for (const item of items) {
    const body = el("div");
    const title = el("h3");
    if (item.url) {
      const a = el("a", item.title);
      a.href = item.url;
      title.append(a);
    } else {
      title.append(...both(item.title));
    }
    body.append(title);
    for (const text of [item.summary, item.detail]) if (text) body.append(el("p", text));
    const small = item.org || (item.tags || []).join(", ");
    if (small) body.append(el("p", small, "sub"));
    if (item.cert) {
      const a = el("a", "", "cert");
      a.href = item.cert;
      a.target = "_blank";
      a.rel = "noopener";
      const img = el("img");
      img.src = item.cert;
      img.alt = "";
      img.loading = "lazy";
      const label = el("span", { ko: "", en: "" });
      label.children[0].textContent = "상장 크게 보기";
      label.children[1].textContent = "View certificate";
      a.append(img, label);
      body.append(a);
    }
    const li = el("li");
    li.append(el("span", item.period, "sub"), body);
    list.append(li);
  }
  return list;
}

document.querySelectorAll("[data-p]").forEach((node) => {
  node.replaceChildren(...both(p[node.dataset.p] || ""));
});
$(".hero .links").replaceWith(linkList());

if (p.projects.length) section("projects", { ko: "프로젝트", en: "Projects" }, [rows(p.projects)]);
if (p.achievements.length) section("achievements", { ko: "수상", en: "Awards" }, [rows(p.achievements)]);
if (p.ai.length) section("ai", "AI", [rows(p.ai)]);
if (p.history.length) section("history", { ko: "학력과 경력", en: "Education & Experience" }, [rows(p.history)]);

// 소개: 사진은 첫 화면이 아니라 여기에 배치
const about = el("div", "", "about");
let photo;
if (p.photo) {
  photo = el("img");
  photo.src = p.photo;
  photo.loading = "lazy";
  about.append(photo);
}
const facts = el("dl");
const lab = el("a", p.lab.fullName + " (" + p.lab.name + ")");
lab.href = p.lab.url;
for (const [term, value] of [
  [{ ko: "이름", en: "Name" }, { ko: p.name.ko + " (" + p.name.en + ")", en: p.name.en }],
  [{ ko: "소속", en: "Affiliation" }, p.role],
  [{ ko: "연구실", en: "Lab" }, lab],
]) {
  const dd = el("dd");
  dd.append(...both(value));
  facts.append(el("dt", term), dd);
}
about.append(facts);
section("about", { ko: "소개", en: "About" }, [about]);

const contact = el("div", "", "contact");
function qrFigure(src, caption, className) {
  const figure = el("figure", "", className);
  const image = el("img");
  image.src = src;
  image.width = image.height = 148;
  figure.append(image, el("figcaption", caption));
  return [figure, image];
}
const [kakaoQr, kakaoCode] = qrFigure("kakao-qr.svg", { ko: "카카오톡 친구 추가", en: "Add me on KakaoTalk" }, "qr");
const [pageQr, code] = qrFigure("qr.svg", { ko: "이 홈페이지 열기", en: "Open this page" }, "qr page");
const codes = el("div", "", "codes");
codes.append(kakaoQr, pageQr);
contact.append(linkList(), codes);
section("contact", { ko: "연락", en: "Contact" }, [contact]);

// 메뉴: 화면에 있는 구역의 제목을 그대로 사용
for (const s of document.querySelectorAll(".block")) {
  const a = el("a");
  a.href = "#" + s.id;
  a.append(...[...s.querySelector("h2").childNodes].map((node) => node.cloneNode(true)));
  $("#nav").append(a);
}

// 한글 / 영어 전환 (선택한 언어는 브라우저에 기억)
function setLanguage(lang) {
  const en = lang === "en";
  document.documentElement.lang = lang;
  document.documentElement.classList.toggle("lang-en", en);
  document.title = en ? p.name.en + " | Portfolio" : p.name.ko + " | " + p.name.en;
  $('meta[name="description"]').content = en ? "About and portfolio of " + p.name.en : p.name.ko + "의 소개와 포트폴리오";
  $("#nav").setAttribute("aria-label", en ? "Sections" : "바로가기");
  $(".diagram svg").setAttribute("aria-label", en
    ? "Conceptual illustration of heat moving from a battery cell into phase change material on both sides"
    : "배터리 셀의 열이 양옆 상변화물질로 전달되는 개념 그림");
  if (photo) photo.alt = en ? "Photo of " + p.name.en : p.name.ko + " 사진";
  kakaoCode.alt = en ? "KakaoTalk friend QR code" : "카카오톡 친구 추가 QR 코드";
  code.alt = en ? "QR code for this page" : "이 홈페이지 주소가 담긴 QR 코드";
  document.querySelectorAll(".lang button").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
  });
}

document.querySelectorAll(".lang button").forEach((button) => {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.lang);
    try { localStorage.setItem("lang", button.dataset.lang); } catch {}
  });
});

let saved = null;
try { saved = localStorage.getItem("lang"); } catch {}
setLanguage(saved === "en" ? "en" : "ko");
