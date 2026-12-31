import { expect, test } from "bun:test";
import { roadmaps, totalHours } from "../roadmaps";

type Topic = {
  id: string;
  importance: number;
  level: string;
  hours: number;
  explanationExercises: string[];
  searchTerms: string[];
  resources: { title: string; url: string }[];
  notes?: string;
  prerequisites?: string[];
  children?: Topic[];
};

test("only the Software Design roadmap is registered", () => {
  expect(roadmaps.map((roadmap) => roadmap.id)).toEqual(["software-design"]);
});

for (const roadmap of roadmaps) {
  test(
    roadmap.id +
      " topics have valid prerequisites, estimates, sources and exercises",
    async () => {
      expect(roadmap.description.trim().length).toBeGreaterThan(0);
      let hours = 0;
      const seen = new Set<string>();
      async function visit(topic: Topic) {
        expect(seen.has(topic.id)).toBe(false);
        expect(Number.isInteger(topic.importance)).toBe(true);
        expect(topic.importance).toBeGreaterThanOrEqual(1);
        expect(topic.importance).toBeLessThanOrEqual(5);
        expect(["beginner", "intermediate", "advanced"]).toContain(topic.level);
        expect(Number.isFinite(topic.hours)).toBe(true);
        expect(topic.hours).toBeGreaterThan(0);
        hours += topic.hours;
        expect(topic.explanationExercises).toHaveLength(5);
        expect(new Set(topic.explanationExercises).size).toBe(5);
        expect(topic.searchTerms.length).toBeGreaterThan(0);
        for (const text of [
          ...topic.explanationExercises,
          ...topic.searchTerms,
        ])
          expect(text.trim().length).toBeGreaterThan(0);
        expect(topic.resources.length).toBeGreaterThan(1);
        expect(new Set(topic.resources.map(({ url }) => url)).size).toBe(
          topic.resources.length,
        );
        for (const { title, url } of topic.resources) {
          expect(title.trim().length).toBeGreaterThan(0);
          expect(new URL(url).protocol).toBe("https:");
        }
        if (topic.notes)
          expect(await Bun.file(topic.notes).exists()).toBe(true);
        for (const prerequisite of topic.prerequisites ?? [])
          expect(seen.has(prerequisite)).toBe(true);
        seen.add(topic.id);
        for (const child of topic.children ?? []) await visit(child);
      }
      for (const stage of roadmap.stages) await visit(stage);
      expect(totalHours(roadmap.stages)).toBeCloseTo(hours);
    },
  );
}
