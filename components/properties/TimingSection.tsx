"use client";

import type { ReactElement } from "react";
import { useTranslation } from "react-i18next";
import { PropertiesField } from "@/components/properties/PropertiesField";
import { CollapsibleSection } from "@/components/ui/CollapsibleSection/CollapsibleSection";
import { NumberInput } from "@/components/ui/NumberInput/NumberInput";
import { SegmentedControl } from "@/components/ui/SegmentedControl/SegmentedControl";
import { Select } from "@/components/ui/Select/Select";
import { I18nNamespaces } from "@/lib/constants/i18n.constants";
import { Direction, EasingKind, LoopMode } from "@/lib/constants/playback.constants";
import { FpsClamp } from "@/lib/constants/ui.constants";
import { useProjectStore } from "@/stores/useProjectStore";
import type { SegmentedControlOption, SelectOption } from "@/types/components";

type SimpleEasingKind = Exclude<EasingKind, EasingKind.CubicBezier>;

export const TimingSection = (): ReactElement => {
  const { t } = useTranslation(I18nNamespaces.Properties);
  const sequences = useProjectStore((store) => store.sequences);
  const activeSequenceId = useProjectStore((store) => store.activeSequenceId);
  const setFps = useProjectStore((store) => store.setFps);
  const setEasing = useProjectStore((store) => store.setEasing);
  const setLoop = useProjectStore((store) => store.setLoop);
  const setDirection = useProjectStore((store) => store.setDirection);

  const sequence = sequences.find((entry) => entry.id === activeSequenceId);

  if (!sequence) {
    return (
      <CollapsibleSection title={t("timing.title")}>
        <p className="text-xs opacity-70">{t("timing.empty")}</p>
      </CollapsibleSection>
    );
  }

  const loopOptions: ReadonlyArray<SegmentedControlOption<LoopMode>> = [
    { label: t("timing.loops.loop"), value: LoopMode.Loop },
    { label: t("timing.loops.once"), value: LoopMode.Once },
    { label: t("timing.loops.pingPong"), value: LoopMode.PingPong },
  ];

  const directionOptions: ReadonlyArray<SegmentedControlOption<Direction>> = [
    { label: t("timing.directions.forward"), value: Direction.Forward },
    { label: t("timing.directions.reverse"), value: Direction.Reverse },
  ];

  const easingOptions: ReadonlyArray<SelectOption<SimpleEasingKind>> = [
    { label: t("timing.easings.steps"), value: EasingKind.Steps },
    { label: t("timing.easings.linear"), value: EasingKind.Linear },
    { label: t("timing.easings.easeIn"), value: EasingKind.EaseIn },
    { label: t("timing.easings.easeOut"), value: EasingKind.EaseOut },
    { label: t("timing.easings.easeInOut"), value: EasingKind.EaseInOut },
  ];

  const currentEasingKind: SimpleEasingKind =
    sequence.easing.kind === EasingKind.CubicBezier ? EasingKind.Steps : sequence.easing.kind;

  return (
    <CollapsibleSection title={t("timing.title")}>
      <PropertiesField label={t("timing.fps")}>
        <NumberInput
          ariaLabel={t("timing.fps")}
          value={sequence.framesPerSecond}
          min={FpsClamp.Min}
          max={FpsClamp.Max}
          onChange={(fps) => setFps(sequence.id, fps)}
        />
      </PropertiesField>
      <PropertiesField label={t("timing.easing")}>
        <Select<SimpleEasingKind>
          ariaLabel={t("timing.easing")}
          value={currentEasingKind}
          options={easingOptions}
          onChange={(kind) => setEasing(sequence.id, { kind })}
        />
      </PropertiesField>
      <PropertiesField label={t("timing.loop")}>
        <SegmentedControl<LoopMode>
          ariaLabel={t("timing.loop")}
          value={sequence.loop}
          options={loopOptions}
          onChange={(loop) => setLoop(sequence.id, loop)}
        />
      </PropertiesField>
      <PropertiesField label={t("timing.direction")}>
        <SegmentedControl<Direction>
          ariaLabel={t("timing.direction")}
          value={sequence.direction}
          options={directionOptions}
          onChange={(direction) => setDirection(sequence.id, direction)}
        />
      </PropertiesField>
    </CollapsibleSection>
  );
};
