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
