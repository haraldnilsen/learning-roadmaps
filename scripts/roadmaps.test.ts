import { expect, test } from "bun:test";
import { roadmaps } from "../roadmaps";

type Topic = {
  id: string;
  importance: number;
  prerequisites?: string[];
  children?: Topic[];
};

for (const roadmap of roadmaps) {
  test(roadmap.id + " has explicit valid importance and ordered prerequisites on every topic", () => {
    const seen = new Set<string>();
    function visit(topic: Topic) {
      expect(seen.has(topic.id)).toBe(false);
      expect(Number.isInteger(topic.importance)).toBe(true);
      expect(topic.importance).toBeGreaterThanOrEqual(1);
      expect(topic.importance).toBeLessThanOrEqual(5);
      for (const prerequisite of topic.prerequisites ?? [])
        expect(seen.has(prerequisite)).toBe(true);
      seen.add(topic.id);
      for (const child of topic.children ?? []) visit(child);
    }
    for (const stage of roadmap.stages) visit(stage);
    expect(seen.size).toBeGreaterThan(0);
  });
}
