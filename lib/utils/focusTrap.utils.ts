const FocusableSelector = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

export const collectFocusable = (container: HTMLElement): ReadonlyArray<HTMLElement> =>
  Array.from(container.querySelectorAll<HTMLElement>(FocusableSelector));

export type FocusBoundary = {
  readonly first: HTMLElement | null;
  readonly last: HTMLElement | null;
};

export const focusBoundary = (container: HTMLElement): FocusBoundary => {
  const focusables = collectFocusable(container);
  return {
    first: focusables[0] ?? null,
    last: focusables[focusables.length - 1] ?? null,
  };
};
