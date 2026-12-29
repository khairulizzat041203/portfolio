/** Seeded random numbers, so drawings look the same on the server and in the browser. */
export function makeRandom(seed: number) {
  let state = seed;
  return () => (state = (state * 16807) % 2147483647) / 2147483647;
}
