export const slugifyFileName = (input: string): string => {
  const lowered = input.toLowerCase();
  const replaced = lowered.replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "");
  return replaced.length === 0 ? "sequence" : replaced;
};

export const cssAnimationIdentifier = (input: string): string => {
  const lowered = input.toLowerCase();
  const replaced = lowered.replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "");
  return replaced.length === 0 ? "sequence" : replaced;
};
