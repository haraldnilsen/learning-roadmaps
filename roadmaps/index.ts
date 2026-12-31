import software from "./software-design.yaml";
export const roadmaps = [software];

type Effort = { hours: number; children?: Effort[] };

export function totalHours(topics: Effort[]): number {
  return topics.reduce(
    (sum, topic) => sum + topic.hours + totalHours(topic.children ?? []),
    0,
  );
}
