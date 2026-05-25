import type { ButtonHTMLAttributes, ReactNode } from "react";
import type { ButtonSize, ButtonVariant } from "@/lib/constants/components.constants";
import type { ToastPosition } from "@/lib/constants/toast.constants";
import type { Direction as TooltipDirection } from "@/lib/constants/tooltip.constants";
import type { FrameCoordinate, GridConfiguration, Sequence } from "./domain";
import type { IconName } from "./icons";

export type { ButtonSize, ButtonVariant, IconName };

export type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
  readonly children: ReactNode;
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  readonly loading?: boolean;
  readonly iconLeft?: IconName;
  readonly iconRight?: IconName;
};

export type SegmentedControlOption<Value extends string> = {
  readonly label: string;
  readonly value: Value;
};

export type SegmentedControlProps<Value extends string> = {
  readonly ariaLabel: string;
  readonly onChange: (value: Value) => void;
  readonly options: ReadonlyArray<SegmentedControlOption<Value>>;
  readonly value: Value;
};

export type FrameCellProps = {
  readonly coordinate: FrameCoordinate;
  readonly grid: GridConfiguration;
  readonly onSelect: (coordinate: FrameCoordinate) => void;
  readonly scale: number;
  readonly sheetHeight: number;
  readonly sheetWidth: number;
  readonly step: number | null;
};

export type GridOverlayProps = {
  readonly grid: GridConfiguration;
  readonly onSelectFrame: (coordinate: FrameCoordinate) => void;
  readonly scale: number;
  readonly sheetHeight: number;
  readonly sheetWidth: number;
  readonly stepByIndex: ReadonlyMap<number, number>;
};

export type SheetCanvasProps = {
  readonly grid: GridConfiguration;
  readonly onSelectFrame: (coordinate: FrameCoordinate) => void;
  readonly spriteHeight: number;
  readonly spriteUrl: string;
  readonly spriteWidth: number;
  readonly stepByIndex: ReadonlyMap<number, number>;
};

export type TransportProps = {
  readonly sequence: Sequence;
};

export type TransportControlIcon =
  | "pause"
  | "play"
  | "skip-end"
  | "skip-start"
  | "step-back"
  | "step-forward"
  | "trash";

export type TransportControlButtonProps = {
  readonly ariaLabel: string;
  readonly disabled?: boolean;
  readonly icon: TransportControlIcon;
  readonly onClick: () => void;
  readonly pressed?: boolean;
};

export type ScrubberProps = {
  readonly frameCount: number;
};

export type TimelineStripProps = {
  readonly sequence: Sequence;
};

export type NumberInputProps = {
  readonly ariaLabel: string;
  readonly max?: number;
  readonly min?: number;
  readonly onChange: (value: number) => void;
  readonly step?: number;
  readonly suffix?: string;
  readonly value: number;
};

export type SelectOption<Value extends string> = {
  readonly label: string;
  readonly value: Value;
};

export type SelectProps<Value extends string> = {
  readonly ariaLabel: string;
  readonly onChange: (value: Value) => void;
  readonly options: ReadonlyArray<SelectOption<Value>>;
  readonly value: Value;
};

export type CollapsibleSectionProps = {
  readonly children: ReactNode;
  readonly defaultOpen?: boolean;
  readonly onToggle?: (open: boolean) => void;
  readonly title: string;
};

export type SequenceChipProps = {
  readonly active: boolean;
  readonly sequence: Sequence;
};

export type ToastViewportProps = {
  readonly position?: ToastPosition;
};

export type ModalProps = {
  readonly acceptLabel?: string;
  readonly cancelLabel?: string;
  readonly children: ReactNode;
  readonly closeAriaLabel?: string;
  readonly disableBackdropClose?: boolean;
  readonly onAccept?: () => void;
  readonly onCancel?: () => void;
  readonly onClose?: () => void;
  readonly open: boolean;
  readonly title: string;
};

export type TooltipProps = {
  readonly children: ReactNode;
  readonly direction?: TooltipDirection;
  readonly label: string;
};

export type ConfirmModalProps = {
  readonly acceptLabel: string;
  readonly closeLabel: string;
  readonly message: string;
  readonly onAccept: () => void;
  readonly onClose: () => void;
  readonly open: boolean;
  readonly title: string;
};
