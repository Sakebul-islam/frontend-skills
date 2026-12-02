/**
 * Lets on-load reveals wait for the preloader on the first visit.
 * Preloader calls markPreloaderDone() when it starts fading; AnimationProvider awaits
 * whenPreloaderDone(). On client navigations it resolves at once.
 */
let done = false;
let resolveDone: () => void = () => {};
const donePromise = new Promise<void>((resolve) => {
  resolveDone = resolve;
});

export const markPreloaderDone = () => {
  if (done) return;
  done = true;
  resolveDone();
};

export const whenPreloaderDone = (): Promise<void> => {
  if (done || typeof document === "undefined" || !document.querySelector(".preloader")) {
    return Promise.resolve();
  }
  return donePromise;
};
