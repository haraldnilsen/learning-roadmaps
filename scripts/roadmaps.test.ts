import { expect, test } from "bun:test";
import { roadmaps, totalHours } from "../roadmaps";

type Topic = {
  id: string;
  importance: number;
  level: string;
  hours: number;
  prerequisites?: string[];
  children?: Topic[];
};

for (const roadmap of roadmaps) {
  test(
    roadmap.id +
      " has valid study estimates, priorities and ordered prerequisites on every topic",
    () => {
      expect(roadmap.description.trim().length).toBeGreaterThan(0);
      const counts = [0, 0, 0, 0, 0];
      let hours = 0;
      const seen = new Set<string>();
      function visit(topic: Topic) {
        expect(seen.has(topic.id)).toBe(false);
        expect(Number.isInteger(topic.importance)).toBe(true);
        expect(topic.importance).toBeGreaterThanOrEqual(1);
        expect(topic.importance).toBeLessThanOrEqual(5);
        counts[topic.importance - 1]++;
        expect(["beginner", "intermediate", "advanced"]).toContain(topic.level);
        expect(Number.isFinite(topic.hours)).toBe(true);
        expect(topic.hours).toBeGreaterThan(0);
        hours += topic.hours;
        for (const prerequisite of topic.prerequisites ?? [])
          expect(seen.has(prerequisite)).toBe(true);
        seen.add(topic.id);
        for (const child of topic.children ?? []) visit(child);
      }
      for (const stage of roadmap.stages) visit(stage);
      expect(totalHours(roadmap.stages)).toBeCloseTo(hours);
      expect(counts[0]).toBeLessThan(counts[1]);
      expect(counts[1]).toBeLessThan(counts[2]);
      expect(counts[2]).toBeGreaterThan(counts[3]);
      expect(counts[3]).toBeGreaterThan(counts[4]);
    },
  );
}
