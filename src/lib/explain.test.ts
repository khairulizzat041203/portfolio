import assert from "node:assert/strict";
import { test } from "node:test";
import { demo } from "../content.ts";
import { axis, background, explain, featureIds, predict, ranges, type Person } from "./explain.ts";
import { makeRandom } from "./random.ts";

const random = makeRandom(99);
const people: Person[] = Array.from({ length: 400 }, () => {
  const person = {} as Person;
  for (const id of featureIds) {
    const { min, max } = ranges[id];
    person[id] = min + Math.round(random() * (max - min));
  }
  return person;
});

test("contributions add up to the score, exactly and as shown", () => {
  for (const person of people) {
    const { base, basePoints, score, scorePoints, steps } = explain(person);
    const exact = steps.reduce((sum, step) => sum + step.value, base);
    const shown = steps.reduce((sum, step) => sum + step.points, basePoints);
    assert.ok(Math.abs(exact - score) < 1e-9);
    assert.ok(Math.abs(score - predict(person)) < 1e-9);
    assert.equal(shown, scorePoints);
    for (const step of steps) {
      assert.ok(Math.abs(step.points - step.value) <= 1.5);
      assert.ok(step.points * step.value >= 0, "shown sign matches the real sign");
    }
  }
});

test("bars stay on the axis, even with every slider at an end", () => {
  const corners = Array.from({ length: 2 ** featureIds.length }, (_, corner) => {
    const person = {} as Person;
    featureIds.forEach((id, index) => {
      person[id] = corner & (1 << index) ? ranges[id].max : ranges[id].min;
    });
    return person;
  });
  for (const person of [...corners, ...people]) {
    for (const { to } of explain(person).steps) assert.ok(to > axis.min && to < axis.max);
  }
});

test("the starting point is the average score of the made-up people", () => {
  const mean = background.reduce((sum, person) => sum + predict(person), 0) / background.length;
  assert.ok(Math.abs(explain(people[0]).base - mean) < 1e-9);
});

test("more exercise never raises the score", () => {
  for (const person of people) {
    const more = { ...person, exercise: Math.min(ranges.exercise.max, person.exercise + 1) };
    assert.ok(predict(more) <= predict(person));
  }
});

test("the 'try this' tip is true: pressure changes the sugar bar", () => {
  const start = demo.examples[0].person;
  const sugar = (person: Person) => explain(person).steps.find((step) => step.id === "sugar")!.value;
  assert.ok(sugar({ ...start, pressure: ranges.pressure.max }) > sugar(start) + 3);
});

test("examples are inside the slider ranges", () => {
  for (const { person } of demo.examples) {
    for (const id of featureIds) {
      assert.ok(person[id] >= ranges[id].min && person[id] <= ranges[id].max);
    }
  }
});
