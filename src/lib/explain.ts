/**
 * The model behind "Explain a prediction". Everything here is made up: the
 * features, the weights and the people. It has no medical meaning.
 *
 * The explanation is real, though. It computes exact Shapley values, the idea
 * behind SHAP, by trying every combination of features.
 */
import { makeRandom } from "./random.ts";

export const featureIds = ["age", "sugar", "pressure", "exercise", "sleep"] as const;
export type FeatureId = (typeof featureIds)[number];
export type Person = Record<FeatureId, number>;

export const ranges: Record<FeatureId, { min: number; max: number; step: number }> = {
  age: { min: 20, max: 80, step: 1 },
  sugar: { min: 0, max: 10, step: 1 },
  pressure: { min: 0, max: 10, step: 1 },
  exercise: { min: 0, max: 10, step: 1 },
  sleep: { min: 4, max: 10, step: 1 },
};

/**
 * The final score is always 0 to 100, but the running total can pass either end
 * on the way there, so the drawn axis is a little wider.
 */
export const axis = { min: -16, max: 112 };

/** A made-up risk score from 0 to 100. */
export function predict(person: Person): number {
  const z =
    -1.3 +
    0.03 * (person.age - 50) +
    0.16 * (person.sugar - 5) +
    0.12 * (person.pressure - 5) +
    // High sugar and high pressure together count for more than each alone.
    0.09 * Math.max(0, person.sugar - 4) * Math.max(0, person.pressure - 4) -
    0.2 * (person.exercise - 4) -
    0.2 * (person.sleep - 7);
  return 100 / (1 + Math.exp(-z));
}

const random = makeRandom(41);

/** Made-up people. Their average score is the starting point of every explanation. */
export const background: Person[] = Array.from({ length: 64 }, () => {
  const person = {} as Person;
  for (const id of featureIds) {
    const { min, max, step } = ranges[id];
    // The mean of two draws, so middle values are more common than extremes.
    const share = (random() + random()) / 2;
    person[id] = min + Math.round((share * (max - min)) / step) * step;
  }
  return person;
});

const COMBINATIONS = 1 << featureIds.length;

const factorial = (n: number): number => (n < 2 ? 1 : n * factorial(n - 1));
const countBits = (n: number): number => (n === 0 ? 0 : (n & 1) + countBits(n >> 1));

/** How much each combination size counts in the Shapley average. */
const weights = featureIds.map(
  (_, size) =>
    (factorial(size) * factorial(featureIds.length - size - 1)) / factorial(featureIds.length),
);

/** Average score when only the features in `known` come from this person. */
function averageScore(person: Person, known: number) {
  let total = 0;
  for (const other of background) {
    const mixed = {} as Person;
    featureIds.forEach((id, index) => {
      mixed[id] = known & (1 << index) ? person[id] : other[id];
    });
    total += predict(mixed);
  }
  return total / background.length;
}

/** Whole numbers that still add up exactly, by giving spare points to the largest remainders. */
export function roundToTotal(values: number[], total: number): number[] {
  const rounded = values.map(Math.floor);
  const spare = total - rounded.reduce((sum, value) => sum + value, 0);
  values
    .map((value, index) => ({ index, remainder: value - Math.floor(value) }))
    .sort((a, b) => b.remainder - a.remainder)
    .slice(0, Math.max(0, spare))
    .forEach(({ index }) => rounded[index]++);
  return rounded.map((value) => value + 0); // Turns -0 into 0.
}

export interface Step {
  id: FeatureId;
  /** Exact contribution, used to draw the bar. */
  value: number;
  /** Whole points, used in text. */
  points: number;
  from: number;
  to: number;
}

export interface Explanation {
  base: number;
  basePoints: number;
  score: number;
  scorePoints: number;
  steps: Step[];
}

export function explain(person: Person): Explanation {
  const scores = Array.from({ length: COMBINATIONS }, (_, known) => averageScore(person, known));
  const values = featureIds.map((_, index) => {
    const bit = 1 << index;
    let value = 0;
    for (let known = 0; known < COMBINATIONS; known++) {
      if (known & bit) continue;
      value += weights[countBits(known)] * (scores[known | bit] - scores[known]);
    }
    return value;
  });

  const base = scores[0];
  const score = scores[COMBINATIONS - 1];
  const basePoints = Math.round(base);
  const scorePoints = Math.round(score);
  const points = roundToTotal(values, scorePoints - basePoints);

  let at = base;
  const steps = featureIds.map((id, index) => {
    const from = at;
    at += values[index];
    return { id, value: values[index], points: points[index], from, to: at };
  });
  return { base, basePoints, score, scorePoints, steps };
}
