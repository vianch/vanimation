import type { Direction, LoopMode } from "@/lib/constants/playback.constants";
import type { ToastKind } from "@/lib/constants/toast.constants";
import type {
  BackgroundMode,
  MobileTab,
  PropertiesSection,
  SheetTab,
  ThemeMode,
} from "@/lib/constants/ui.constants";
import type { SequenceId } from "./branded";
import type { FrameCoordinate, GridConfiguration, Project } from "./domain";
import type { ExportJob, ExportProgress } from "./export";
import type { EasingMode, PlaybackState } from "./playback";
import type { ScaleFactor } from "./ui";

export type LoadSheetInput = {
  readonly spriteUrl: string;
  readonly spriteWidth: number;
  readonly spriteHeight: number;
  readonly fileName: string;
};

export type ProjectActions = {
  readonly loadSheet: (input: LoadSheetInput) => void;
  readonly updateGrid: (partial: Partial<GridConfiguration>) => void;
  readonly createSequence: (name?: string) => SequenceId;
  readonly duplicateSequence: (id: SequenceId) => SequenceId | null;
  readonly removeSequence: (id: SequenceId) => void;
  readonly renameSequence: (id: SequenceId, name: string) => void;
  readonly setActiveSequence: (id: SequenceId | null) => void;
  readonly addFrame: (id: SequenceId, frame: FrameCoordinate) => void;
  readonly clearAllSequences: () => void;
  readonly clearFrames: (id: SequenceId) => void;
  readonly removeFrameAtStep: (id: SequenceId, step: number) => void;
  readonly reorderFrames: (id: SequenceId, frames: ReadonlyArray<FrameCoordinate>) => void;
  readonly setFps: (id: SequenceId, fps: number) => void;
  readonly setEasing: (id: SequenceId, easing: EasingMode) => void;
  readonly setLoop: (id: SequenceId, loop: LoopMode) => void;
  readonly setDirection: (id: SequenceId, direction: Direction) => void;
  readonly resetProject: () => void;
};

export type ProjectStore = Project & ProjectActions;

export type UiState = {
  readonly theme: ThemeMode;
  readonly scale: ScaleFactor;
  readonly backgroundMode: BackgroundMode;
  readonly backgroundColor: string;
  readonly activeMobileTab: MobileTab;
  readonly expandedSections: ReadonlyArray<PropertiesSection>;
  readonly sheetTab: SheetTab;
};

export type UiActions = {
  readonly setTheme: (theme: ThemeMode) => void;
  readonly toggleTheme: () => void;
  readonly setScale: (scale: ScaleFactor) => void;
  readonly setBackgroundMode: (mode: BackgroundMode) => void;
  readonly setBackgroundColor: (hex: string) => void;
  readonly setMobileTab: (tab: MobileTab) => void;
  readonly toggleSection: (section: PropertiesSection) => void;
  readonly setSheetTab: (tab: SheetTab) => void;
};

export type UiStore = UiState & UiActions;

export type ExportState = {
  readonly job: ExportJob | null;
  readonly progress: ExportProgress | null;
  readonly lastError: string | null;
};

export type ExportActions = {
  readonly startJob: (job: ExportJob) => void;
  readonly updateProgress: (progress: ExportProgress) => void;
  readonly completeJob: () => void;
  readonly failJob: (message: string) => void;
  readonly cancelJob: () => void;
};

export type ExportStore = ExportState & ExportActions;

export type PlaybackTickInput = {
  readonly direction: Direction;
  readonly elapsedMs: number;
  readonly frameCount: number;
  readonly framesPerSecond: number;
  readonly loop: LoopMode;
};

export type PlaybackStoreState = PlaybackState;

export type PlaybackStoreActions = {
  readonly goToEnd: (frameCount: number) => void;
  readonly goToStart: (frameCount: number) => void;
  readonly reset: () => void;
  readonly seekToStep: (step: number, frameCount: number) => void;
  readonly stepBack: (frameCount: number) => void;
  readonly stepForward: (frameCount: number) => void;
  readonly tick: (input: PlaybackTickInput) => void;
  readonly togglePlay: () => void;
};

export type PlaybackStore = PlaybackStoreState & PlaybackStoreActions;

export type ToastDescriptor = {
  readonly id: string;
  readonly kind: ToastKind;
  readonly message: string;
};

export type ToastShowInput = {
  readonly durationMs?: number;
  readonly kind?: ToastKind;
  readonly message: string;
};

export type ToastState = {
  readonly current: ToastDescriptor | null;
};

export type ToastActions = {
  readonly dismiss: () => void;
  readonly show: (input: ToastShowInput) => void;
};

export type ToastStore = ToastState & ToastActions;
