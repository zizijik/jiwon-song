const p = window.PROFILE;
const content = document.getElementById("content");

function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

for (const key of ["name", "nameEn", "role", "headline"]) {
  const node = document.getElementById(key);
  if (p[key]) node.textContent = p[key];
  else node.remove();
}

if (p.photo) {
  const photo = document.getElementById("photo");
  photo.src = p.photo;
  photo.alt = p.name + " 사진";
  photo.hidden = false;
}

for (const link of p.links) {
  const a = el("a", link.label);
  a.href = link.url;
  const li = el("li");
  li.append(a);
  document.getElementById("links").append(li);
}

function section(title, items, build) {
  if (!items.length) return;
  const wrap = el("section");
  wrap.append(el("h2", title), build(items));
  content.append(wrap);
}

section("소개", p.about, (lines) => {
  const box = el("div", "", "about");
  lines.forEach((line) => box.append(el("p", line)));
  return box;
});

section("관심 분야", p.interests, (words) => {
  const list = el("ul", "", "chips");
  words.forEach((word) => list.append(el("li", word)));
  return list;
});

section("프로젝트", p.projects, (projects) => {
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
    li.append(title, el("p", project.period, "period"), el("p", project.summary));
    if (project.tags.length) li.append(el("p", project.tags.join(", "), "tags"));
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

section("학력과 경력", p.history, timeline);
section("성과", p.achievements, timeline);
