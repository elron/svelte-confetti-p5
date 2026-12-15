# Changelog

All notable changes to `svelte-confetti-p5`.

## 0.2.2 – 2026-12-15

### Added

- `preload()`: loads p5 ahead of time, so the first rain starts the moment `<ConfettiP5>` mounts instead of after p5 downloads. Lets an app warm it up without importing `p5` itself.

## 0.2.1 – 2026-12-15

### Fixed

- **Stray confetti at the bottom of the page.** If `<ConfettiP5>` was removed while p5 was still loading (a `{#key}` re-mount, leaving the page, a hot reload), p5 was created anyway – with no element to mount into, so it appended its canvas to the end of `<body>`, where it kept raining and was never removed. p5 is now never created once the component is gone.
- **p5 kept running after the confetti finished.** With `destoryOnFinish`, the canvas disappeared once every particle fell, but p5's draw loop and window listeners went on. The p5 instance is now removed together with its canvas.

### Changed

- p5 is mounted directly into the component's own element. The `p5-svelte` dependency is gone; `p5` (^1.11.2) is a direct dependency instead. If your app imported `p5-svelte` relying on this package to install it, add it to your own dependencies.

## 0.2.0 – 2023-08-22

- `shapes="images"` and the `images` prop: images as particles.

## 0.1.2 – 2023-07-01

- Svelte 4 support.

## 0.1.1 – 2023-06-26

- `@types/p5` added as a dependency.

## 0.1.0 – 2023-06-21

- Fixed a memory leak when the p5 instance was re-created.

## 0.0.1 – 0.0.8 – 2023-04-22

- First releases: the component, its props, canvas width and height (`w`, `h`), examples and a REPL.
