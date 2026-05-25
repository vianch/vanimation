export const focusElementById = (elementId: string): void => {
  if (typeof document === "undefined") {
    return;
  }
  const element = document.getElementById(elementId);
  if (element instanceof HTMLElement) {
    element.focus();
  }
};
