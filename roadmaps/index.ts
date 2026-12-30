import software from "./software-design.yaml";
import ux from "./ux-design.yaml";

import architecture from "./system-architecture.yaml";

export const roadmaps = [software, ux, architecture];

type Effort = { hours: number; children?: Effort[] };

export function totalHours(topics: Effort[]): number {
  return topics.reduce(
    (sum, topic) => sum + topic.hours + totalHours(topic.children ?? []),
    0,
  );
}

type ProgressTopic = {
  status: "planned" | "learning" | "understood";
  children?: ProgressTopic[];
};

export function roadmapProgress(topics: ProgressTopic[]) {
  let total = 0;
  let mastered = 0;

  function visit(topic: ProgressTopic) {
    total++;
    if (topic.status === "understood") mastered++;
    for (const child of topic.children ?? []) visit(child);
  }

  for (const topic of topics) visit(topic);
  const percent = total ? Math.floor((mastered * 100) / total) : 0;
  return { mastered, total, percent };
}
