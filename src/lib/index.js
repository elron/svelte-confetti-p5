// Reexport your entry components here
export { default as ConfettiP5 } from "./ConfettiP5.svelte";

/**
 * Loads p5 (the canvas library ConfettiP5 draws with) ahead of time, so the
 * first rain starts the moment <ConfettiP5> mounts - in step with a sound or
 * anything else started at the same moment - instead of after p5 downloads.
 * Safe to call any number of times; p5 loads once.
 * @returns {Promise<void>}
 */
export function preload() {
  return import("p5").then(() => {});
}
