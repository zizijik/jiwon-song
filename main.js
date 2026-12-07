const p = window.PROFILE;
const $ = (selector) => document.querySelector(selector);

function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

document.querySelectorAll("[data-p]").forEach((node) => {
  node.textContent = p[node.dataset.p] || "";
});

if (p.photo) {
  const photo = $("#photo");
  photo.src = p.photo;
  photo.alt = p.name + " 사진";
  photo.hidden = false;
} else {
  $(".portrait").remove();
}

document.querySelectorAll(".links").forEach((list) => {
  for (const link of p.links) {
    const a = el("a", link.label);
    a.href = link.url;
    const li = el("li");
    li.append(a);
    list.append(li);
  }
});

// 흐르는 키워드 띠: 끊김 없이 이어지도록 같은 묶음을 두 번 배치
if (p.keywords.length) {
  for (let copy = 0; copy < 2; copy++) {
    const group = el("ul");
    for (let i = 0; i < 3; i++) p.keywords.forEach((word) => group.append(el("li", word)));
    $("#marquee").append(group);
  }
} else {
  $(".marquee").remove();
}

function section(id, title, items, list) {
  if (!items.length) return;
  const wrap = el("section", "", "wrap");
  wrap.id = id;
  wrap.dataset.nav = title;
  wrap.append(el("h2", title), list(items));
  $("#content").append(wrap);
}

section("projects", "프로젝트", p.projects, (projects) => {
  const list = el("ul", "", "projects");
  for (const project of projects) {
    const li = el("li");
    const title = el("h3");
    if (project.url) {
      const a = el("a", project.title);
      a.href = project.url;
      title.append(a);
    } else {
      title.textContent = project.title;
    }
    li.append(el("p", project.period, "period"), title, el("p", project.summary));
    if (project.tags && project.tags.length) li.append(el("p", project.tags.join(", "), "period"));
    list.append(li);
  }
  return list;
});

function timeline(items) {
  const list = el("ol", "", "timeline");
  for (const item of items) {
    const body = el("div");
    body.append(el("h3", item.title));
    if (item.detail) body.append(el("p", item.detail));
    const li = el("li");
    li.append(el("span", item.period, "period"), body);
    list.append(li);
  }
  return list;
}

section("history", "학력과 경력", p.history, timeline);
section("achievements", "수상", p.achievements, (awards) => {
  const list = el("ul", "", "projects awards");
  for (const award of awards) {
    const li = el("li");
    li.append(el("p", award.period, "period"), el("h3", award.title), el("p", award.detail), el("p", award.org, "period"));
    list.append(li);
  }
  return list;
});

$("#lab").href = p.lab.url;
$("#labText").append(el("b", p.lab.fullName), el("span", p.lab.detail));

const menu = [...document.querySelectorAll("[data-nav]")].map((s) => [s.id, s.dataset.nav]);
menu.push(["contact", "연락"]);
for (const [id, label] of menu) {
  const a = el("a", label);
  a.href = "#" + id;
  $("#nav").append(a);
}

function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $(".progress").style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  $(".top").classList.toggle("solid", scrollY > 40);
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();
