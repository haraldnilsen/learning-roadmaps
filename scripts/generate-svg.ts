import { roadmaps } from "../roadmaps";

type Topic = {
  title: string;
  status: "planned" | "learning" | "understood";
  children?: Topic[];
};

const escapeText = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

for (const roadmap of roadmaps) {
  const shapes: string[] = [];
  const marks = { planned: "○", learning: "◐", understood: "✓" };
  let y = 64;

  function draw(topic: Topic, depth: number, parentY: number) {
    const x = 22 + depth * 32;
    const row = y;
    const fill = {
      planned: depth ? "#fffef9" : "#ffdf71",
      learning: "#bbdfff",
      understood: "#a9e9bf",
    }[topic.status];
    if (depth)
      shapes.push(
        `<path d="M${x - 16} ${parentY + 40} V${row + 20} h16" stroke="#213042" fill="none"/>`,
      );
    shapes.push(`<rect x="${x}" y="${row}" width="${536 - x}" height="40" rx="7" fill="${fill}" stroke="#213042" stroke-width="2"/>
  <text x="${x + 12}" y="${row + 26}" font-weight="${depth ? 400 : 700}">${marks[topic.status]} ${escapeText(topic.title)}</text>`);
    y += 50;
    for (const child of topic.children ?? []) draw(child, depth + 1, row);
  }
  for (const stage of roadmap.stages) {
    draw(stage, 0, 0);
    y += 10;
  }
  await Bun.write(
    `dist/${roadmap.id}.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" xml:lang="en" width="560" height="${y}" viewBox="0 0 560 ${y}" font-family="system-ui,sans-serif" font-size="17" fill="#213042">
<title>${escapeText(roadmap.title)}</title>
<rect width="560" height="${y}" fill="#fffcf1"/>
<text x="22" y="38" font-size="16">${escapeText(roadmap.title)}　○ Planned　 ◐ Practicing　 ✓ Mastered</text>
${shapes.join("\n")}
</svg>`,
  );
}
