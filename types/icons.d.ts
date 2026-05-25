export type IconName =
  | "check"
  | "chevron-down"
  | "chevron-up"
  | "copy"
  | "download"
  | "folder"
  | "grip"
  | "moon"
  | "pause"
  | "play"
  | "plus"
  | "skip-end"
  | "skip-start"
  | "step-back"
  | "step-forward"
  | "sun"
  | "trash"
  | "upload"
  | "x";

export type IconProps = {
  readonly className?: string;
  readonly name: IconName;
  readonly size?: number;
  readonly title?: string;
};
