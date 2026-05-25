"use client";

import type { ChangeEvent, ReactElement } from "react";
import { useTranslation } from "react-i18next";
import { PropertiesField } from "@/components/properties/PropertiesField";
import { CollapsibleSection } from "@/components/ui/CollapsibleSection/CollapsibleSection";
import { SegmentedControl } from "@/components/ui/SegmentedControl/SegmentedControl";
import { I18nNamespaces } from "@/lib/constants/i18n.constants";
import { BackgroundMode, ScaleOptions } from "@/lib/constants/ui.constants";
import { useUiStore } from "@/stores/useUiStore";
import type { ScaleFactor } from "@/types/ui";
import type { SegmentedControlOption } from "@/types/components";

type ScaleString = `${ScaleFactor}`;

export const BackgroundSection = (): ReactElement => {
  const { t } = useTranslation(I18nNamespaces.Properties);
  const backgroundMode = useUiStore((store) => store.backgroundMode);
  const backgroundColor = useUiStore((store) => store.backgroundColor);
  const scale = useUiStore((store) => store.scale);
  const setBackgroundMode = useUiStore((store) => store.setBackgroundMode);
  const setBackgroundColor = useUiStore((store) => store.setBackgroundColor);
  const setScale = useUiStore((store) => store.setScale);

  const modeOptions: ReadonlyArray<SegmentedControlOption<BackgroundMode>> = [
    { label: t("background.modes.checker"), value: BackgroundMode.Checker },
    { label: t("background.modes.solid"), value: BackgroundMode.Solid },
    { label: t("background.modes.transparent"), value: BackgroundMode.Transparent },
  ];

  const scaleOptions: ReadonlyArray<SegmentedControlOption<ScaleString>> = ScaleOptions.map(
    (factor) => ({ label: `${factor}×`, value: `${factor}` as ScaleString }),
  );

  const handleColorChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setBackgroundColor(event.target.value);
  };

  return (
    <CollapsibleSection title={t("background.title")}>
      <PropertiesField label={t("background.title")}>
        <SegmentedControl<BackgroundMode>
          ariaLabel={t("background.title")}
          value={backgroundMode}
          options={modeOptions}
          onChange={setBackgroundMode}
        />
      </PropertiesField>
      {backgroundMode === BackgroundMode.Solid ? (
        <PropertiesField label={t("background.color")}>
          <input
            type="color"
            aria-label={t("background.color")}
            value={backgroundColor}
            onChange={handleColorChange}
            className="h-8 w-12 rounded border"
            style={{ borderColor: "var(--color-rule-2)" }}
          />
        </PropertiesField>
      ) : null}
      <PropertiesField label={t("background.scale")}>
        <SegmentedControl<ScaleString>
          ariaLabel={t("background.scale")}
          value={`${scale}` as ScaleString}
          options={scaleOptions}
          onChange={(next) => setScale(Number(next) as ScaleFactor)}
        />
      </PropertiesField>
    </CollapsibleSection>
  );
};
