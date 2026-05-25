const FormTagNames = new Set(["INPUT", "TEXTAREA", "SELECT"]);

export const isFormFieldFocused = (target: EventTarget | null): boolean => {
  if (!(target instanceof HTMLElement)) {
    return false;
  }
  if (FormTagNames.has(target.tagName)) {
    return true;
  }
  return target.isContentEditable;
};

export const hasPrimaryModifier = (event: KeyboardEvent): boolean => event.metaKey || event.ctrlKey;

export const parseDigit = (key: string): number | null => {
  if (key.length !== 1) {
    return null;
  }
  const code = key.charCodeAt(0);
  if (code < 49 || code > 57) {
    return null;
  }
  return code - 48;
};
