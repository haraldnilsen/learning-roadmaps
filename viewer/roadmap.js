import { roadmaps, roadmapProgress, totalHours } from "../roadmaps";

const [roadmap] = roadmaps;

const el = (id) => document.getElementById(id);
const viewport = document.querySelector("main");
const sheet = el("map");
const svg = sheet.querySelector("svg");
const dialog = document.querySelector("dialog");
const labels = {
  planned: "Planned",
  learning: "Practicing",
  understood: "Mastered",
};
const importanceLabels = {
  1: "Optional awareness",
  2: "Specialized",
  3: "Useful when relevant",
  4: "High value",
  5: "Essential",
};
const entries = [];
const byId = new Map();
function append(tag, parent, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  parent.append(node);
  return node;
}
function levelName(topic) {
  return topic.level[0].toUpperCase() + topic.level.slice(1);
}
function register(topic, parent, stage) {
  const index = entries.length;
  const button = append("button", sheet);
  append("span", button, topic.title).className = "node-title";
  const meta = append("span", button);
  meta.className = "meta";
  append("span", meta, topic.importance + "/5").className = "importance";
  append("span", meta, levelName(topic) + " · " + topic.hours + " h");
  const entry = { topic, parent, stage, button, index };
  entries.push(entry);
  byId.set(topic.id, entry);
  button.className = "node " + topic.status;
  button.style.setProperty("--tilt", (((index * 7) % 5) - 2) * 0.65 + "deg");
  button.setAttribute(
    "aria-label",
    topic.title +
      ", " +
      labels[topic.status] +
      ", importance " +
      topic.importance +
      " out of 5: " +
      importanceLabels[topic.importance] +
      ", " +
      topic.level +
      ", " +
      topic.hours +
      (topic.hours === 1 ? " hour" : " hours"),
  );
  button.dataset.importance = topic.importance;
  if (!parent) {
    button.classList.add("stage");
    append("small", button, "STEP " + String(stage + 1).padStart(2, "0"));
  }
  if (topic.status !== "planned")
    append("b", button, topic.status === "learning" ? "◐" : "✓");
  button.onclick = () => openTopic(entry);
  entry.children = (topic.children || []).map((child) =>
    register(child, entry, stage),
  );
  return entry;
}
const stages = roadmap.stages.map((topic, i) => register(topic, null, i));
document.title = roadmap.title + " · Learning Roadmaps";
document.querySelector("h1").textContent = roadmap.title;
el("description").textContent = roadmap.description;
append(
  "span",
  document.querySelector("h1"),
  totalHours(roadmap.stages) + " h total",
);
const progress = roadmapProgress(roadmap.stages);
el("progress").max = progress.total || 1;
el("progress").value = progress.mastered;
el("progress-summary").textContent =
  progress.mastered +
  " of " +
  progress.total +
  " mastered · " +
  progress.percent +
  "%";

const checks = new Map();
function showMastery(parent, topic) {
  const list = append("fieldset", parent);
  append("legend", list, "Mastery checklist");
  const hint = append(
    "small",
    list,
    "Checks are saved in this browser. Confirm mastery in a learning session to update the topic status.",
  );
  const groups = {
    theory: "Theory",
    practice: "Practice",
    judgment: "Judgment",
    transfer: "Apply in a new situation",
    question: "Interview question",
  };
  function storageWarning() {
    hint.textContent =
      "Browser storage is blocked. Checks last until you reload the page.";
  }
  for (const [group, title] of Object.entries(groups)) {
    append("strong", list, title);
    const items =
      group === "question" ? [topic.mastery.question] : topic.mastery[group];
    for (const text of items) {
      const key = ["learning-roadmaps", roadmap.id, topic.id, group, text].join(
        ":",
      );
      const label = append("label", list);
      const box = append("input", label);
      box.type = "checkbox";
      append("span", label, text);
      try {
        box.checked = checks.get(key) ?? localStorage.getItem(key) === "1";
      } catch {
        box.checked = checks.get(key) ?? false;
        storageWarning();
      }
      box.onchange = () => {
        checks.set(key, box.checked);
        try {
          if (box.checked) localStorage.setItem(key, "1");
          else localStorage.removeItem(key);
        } catch {
          storageWarning();
        }
      };
    }
  }
}

function openTopic(entry) {
  const { topic, parent, index, stage } = entry;
  el("trail").textContent =
    "Step " +
    (stage + 1) +
    (parent ? " / " + parent.topic.title : "") +
    " · " +
    labels[topic.status];
  el("topic").textContent = topic.title;
  const details = el("details");
  details.replaceChildren();
  function section(title, text) {
    append("h3", details, title);
    append("p", details, text);
  }
  function link(title, url) {
    const a = append("a", details, title + " ↗");
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  }
  const subtotal = topic.children?.length
    ? " · " + totalHours([topic]) + " h including subtopics"
    : "";
  append(
    "p",
    details,
    levelName(topic) +
      " · " +
      topic.hours +
      " h for theory, practice and self-check" +
      subtotal,
  );
  section(
    "Importance",
    topic.importance + "/5 · " + importanceLabels[topic.importance],
  );
  section("Learning goal", topic.goal);
  append("p", details, topic.explanation);
  append("h3", details, "Explanation exercises");
  const exercises = append("ol", details);
  for (const exercise of topic.explanationExercises)
    append("li", exercises, exercise);
  section("Practical exercise", topic.exercise);
  if (topic.prerequisites?.length) {
    append("h3", details, "Prerequisites");
    for (const id of topic.prerequisites) {
      const target = byId.get(id);
      if (!target) {
        append("p", details, "Unknown topic: " + id);
        continue;
      }
      const jump = append("button", details, target.topic.title);
      jump.className = "link";
      jump.onclick = () => openTopic(target);
    }
  }
  append("h3", details, "Search terms");
  const searchTerms = append("ul", details);
  for (const term of topic.searchTerms) append("li", searchTerms, term);
  append("h3", details, "Learning resources");
  for (const resource of topic.resources)
    if (resource.url.startsWith("https://")) link(resource.title, resource.url);
  showMastery(details, topic);
  if (topic.projects?.length) section("Projects", topic.projects.join(", "));
  if (topic.notes)
    link(
      "My notes on GitHub",
      "https://github.com/haraldnilsen/learning-roadmaps/blob/main/" +
        topic.notes,
    );
  el("prev").disabled = index === 0;
  el("next").disabled = index === entries.length - 1;
  el("prev").onclick = () => openTopic(entries[index - 1]);
  el("next").onclick = () => openTopic(entries[index + 1]);
  dialog.onclose = () => entry.button.focus({ preventScroll: true });
  entry.button.scrollIntoView({ block: "nearest", inline: "nearest" });
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  dialog.querySelector("form button").focus();
}
dialog.onclick = (e) => {
  const rect = dialog.getBoundingClientRect();
  if (
    e.target === dialog &&
    (e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom)
  )
    dialog.close();
};

function line(d, branch = false) {
  const p = document.createElementNS(svg.namespaceURI, "path");
  p.setAttribute("d", d);
  if (branch) p.setAttribute("class", "branch");
  svg.append(p);
}
function place(entry, x, y, width, height) {
  Object.assign(entry, { x, y, width, height });
  Object.assign(entry.button.style, {
    left: x - width / 2 + "px",
    top: y - height / 2 + "px",
    width: width + "px",
    height: height + "px",
  });
}
let width,
  height,
  scale = 1;
function layout() {
  svg.replaceChildren();
  const narrow = viewport.clientWidth < 680;
  width = narrow ? 340 : 860;
  let top = 0;
  for (const stage of stages) {
    const sign = stage.stage % 2 ? -1 : 1;
    const x = narrow ? 166 : width / 2 - sign * 25;
    let bottom;
    if (narrow) {
      place(stage, x, top + 75, 215, 100);
      bottom = stage.y + 50;
      function placeChildren(entry, depth) {
        for (const child of entry.children) {
          const cx = 199 + Math.min(depth, 2) * 9;
          const cy = bottom + 108;
          const elbow = 68 + Math.min(depth, 4) * 9;
          place(child, cx, cy, 214, 94);
          line(`M${entry.x} ${entry.y} H${elbow} V${cy} H${cx}`, true);
          bottom = cy + 47;
          placeChildren(child, depth + 1);
        }
      }
      placeChildren(stage, 0);
    } else {
      const columns = [[], []];
      function addBranch(column, entry, depth) {
        column.push({ entry, depth });
        for (const child of entry.children) addBranch(column, child, depth + 1);
      }
      stage.children.forEach((child, index) =>
        addBranch(columns[index % 2], child, 0),
      );
      const rows = Math.max(...columns.map((column) => column.length), 1);
      const rowHeight = 112;
      const firstRow = top + 66;
      place(stage, x, firstRow + ((rows - 1) * rowHeight) / 2, 224, 100);
      bottom = Math.max(stage.y + 50, firstRow + (rows - 1) * rowHeight + 47);
      columns.forEach((column, index) => {
        const side = index === 0 ? -sign : sign;
        column.forEach(({ entry, depth }, row) => {
          const cx = x + side * (237 + Math.min(depth, 2) * 27);
          const cy = firstRow + row * rowHeight;
          place(entry, cx, cy, 204, 94);
          const parent = entry.parent;
          if (parent === stage) {
            line(
              `M${x} ${stage.y} Q${x + side * 154} ${stage.y} ${cx} ${cy}`,
              true,
            );
          } else {
            const elbow = parent.x - side * 115;
            line(`M${parent.x} ${parent.y} H${elbow} V${cy} H${cx}`, true);
          }
        });
      });
    }
    const y = stage.y;
    const prev = stages[stage.stage - 1];
    if (prev) {
      const end = y - 58;
      const start = prev.y + 54;
      if (narrow)
        line(
          "M" +
            prev.x +
            " " +
            start +
            " Q28 " +
            start +
            " 28 " +
            (start + 42) +
            " V" +
            (end - 36) +
            " Q28 " +
            (end - 12) +
            " " +
            (x - 16) +
            " " +
            (end - 12) +
            " L" +
            x +
            " " +
            end +
            " m-13 -1 l13 1 -4 -12",
        );
      else
        line(
          "M" +
            prev.x +
            " " +
            start +
            " C" +
            (prev.x + sign * 45) +
            " " +
            (start + 53) +
            " " +
            (x - sign * 24) +
            " " +
            (end - 52) +
            " " +
            x +
            " " +
            end +
            " m-9 -10 l9 10 7 -12",
        );
    }
    top = bottom + (narrow ? 32 : 48);
  }
  height = top + 12;
  sheet.style.width = width + "px";
  sheet.style.height = height + "px";
  zoom(Math.min(1, viewport.clientWidth / width));
}
function minimumZoom() {
  return Math.min(
    0.15,
    viewport.clientHeight / height,
    viewport.clientWidth / width,
  );
}
function zoom(value) {
  const next = Math.min(2.5, Math.max(minimumZoom(), value));
  const ratio = next / scale;
  const cx =
    width * scale <= viewport.clientWidth
      ? (width * next) / 2
      : (viewport.scrollLeft + viewport.clientWidth / 2) * ratio;
  const cy = (viewport.scrollTop + viewport.clientHeight / 2) * ratio;
  scale = next;
  sheet.style.zoom = scale;
  viewport.scrollLeft = cx - viewport.clientWidth / 2;
  viewport.scrollTop = cy - viewport.clientHeight / 2;
  el("more").disabled = scale >= 2.5;
  el("less").disabled = scale <= minimumZoom();
}
el("more").onclick = () => zoom(scale * 1.25);
el("less").onclick = () => zoom(scale / 1.25);
el("fit").onclick = () =>
  zoom(Math.min(viewport.clientWidth / width, viewport.clientHeight / height));
layout();
let lastWidth = viewport.clientWidth;
window.addEventListener("resize", () => {
  if (viewport.clientWidth !== lastWidth) {
    layout();
    lastWidth = viewport.clientWidth;
  }
});

let drag;
viewport.addEventListener("pointerdown", (event) => {
  if (
    event.pointerType !== "mouse" ||
    event.button !== 0 ||
    event.target.closest("button")
  )
    return;
  viewport.setPointerCapture(event.pointerId);
  drag = {
    x: event.clientX + viewport.scrollLeft,
    y: event.clientY + viewport.scrollTop,
  };
});
viewport.addEventListener("pointermove", (event) => {
  if (!drag) return;
  viewport.scrollTo(drag.x - event.clientX, drag.y - event.clientY);
});
viewport.addEventListener("lostpointercapture", () => {
  drag = null;
});
