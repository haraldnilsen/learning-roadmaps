import { roadmaps, roadmapProgress, totalHours } from "../roadmaps";

type Topic = {
  title: string;
  status: "planned" | "learning" | "understood";
  importance: number;
  level: string;
  hours: number;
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
  const description: string[] = [];
  for (const word of roadmap.description.split(" ")) {
    const line = description.at(-1);
    if (!line || line.length + word.length >= 78) description.push(word);
    else description[description.length - 1] += " " + word;
  }
  const progress = roadmapProgress(roadmap.stages);
  const progressY = 70 + description.length * 21;
  const barWidth = progress.total ? (progress.mastered / progress.total) * 650 : 0;
  const legendY = progressY + 44;
  let y = legendY + 22;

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
    shapes.push(`<rect x="${x}" y="${row}" width="${676 - x}" height="40" rx="7" fill="${fill}" stroke="#213042" stroke-width="2"/>
  <text x="${x + 12}" y="${row + 26}" font-weight="${depth ? 400 : 700}">${marks[topic.status]} ${escapeText(topic.title)}</text>
  <text x="660" y="${row + 25}" text-anchor="end" font-size="13" font-weight="600">${topic.level} · ${topic.hours} h · ${topic.importance}/5</text>`);
    y += 50;
    for (const child of topic.children ?? []) draw(child, depth + 1, row);
  }
  for (const stage of roadmap.stages) {
    draw(stage, 0, 0);
    y += 10;
  }
  await Bun.write(
    `dist/${roadmap.id}.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" xml:lang="en" width="700" height="${y}" viewBox="0 0 700 ${y}" font-family="system-ui,sans-serif" font-size="17" fill="#213042">
<title>${escapeText(roadmap.title)}</title>
<rect width="700" height="${y}" fill="#fffcf1"/>
<text x="22" y="32" font-size="20" font-weight="700">${escapeText(roadmap.title)}</text>
<text x="660" y="32" text-anchor="end" font-weight="600">${totalHours(roadmap.stages)} h total</text>
${description.map((line, i) => `<text x="22" y="${58 + i * 21}" font-size="14">${escapeText(line)}</text>`).join("\n")}
<text x="22" y="${progressY}" font-size="14" font-weight="600">Roadmap progress</text>
<text x="672" y="${progressY}" text-anchor="end" font-size="14" font-weight="600">${progress.mastered} of ${progress.total} mastered · ${progress.percent}%</text>
<rect x="22" y="${progressY + 8}" width="650" height="12" rx="6" fill="#fffef9"/>
<rect x="22" y="${progressY + 8}" width="${barWidth}" height="12" rx="6" fill="#a9e9bf"/>
<rect x="22" y="${progressY + 8}" width="650" height="12" rx="6" fill="none" stroke="#213042"/>
<text x="22" y="${legendY}" font-size="14">○ Planned · ◐ Practicing · ✓ Mastered · Importance: 1 optional – 5 essential</text>
${shapes.join("\n")}
</svg>`,
  );
}
