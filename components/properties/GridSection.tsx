"use client";

import type { ReactElement } from "react";
import { useTranslation } from "react-i18next";
import { PropertiesField } from "@/components/properties/PropertiesField";
import { CollapsibleSection } from "@/components/ui/CollapsibleSection/CollapsibleSection";
import { NumberInput } from "@/components/ui/NumberInput/NumberInput";
import { I18nNamespaces } from "@/lib/constants/i18n.constants";
import { GridLimits } from "@/lib/constants/ui.constants";
import { frameSize } from "@/lib/grid/frameMath";
import { useProjectStore } from "@/stores/useProjectStore";

export const GridSection = (): ReactElement => {
  const { t } = useTranslation(I18nNamespaces.Properties);
  const grid = useProjectStore((store) => store.grid);
  const spriteWidth = useProjectStore((store) => store.spriteWidth);
  const spriteHeight = useProjectStore((store) => store.spriteHeight);
  const updateGrid = useProjectStore((store) => store.updateGrid);

  const tileSize =
    spriteWidth > 0 && spriteHeight > 0
      ? frameSize(grid, spriteWidth, spriteHeight)
      : { height: 0, width: 0 };

  return (
    <CollapsibleSection title={t("grid.title")}>
      <PropertiesField label={t("grid.tileWidth")}>
        <span className="text-xs tabular-nums" style={{ color: "var(--color-ink-2)" }}>
          {Math.round(tileSize.width)} px
        </span>
      </PropertiesField>
      <PropertiesField label={t("grid.tileHeight")}>
        <span className="text-xs tabular-nums" style={{ color: "var(--color-ink-2)" }}>
          {Math.round(tileSize.height)} px
        </span>
      </PropertiesField>

      <PropertiesField label={t("grid.rows")}>
        <NumberInput
          ariaLabel={t("grid.rows")}
          value={grid.rows}
          min={GridLimits.MinRows}
          max={GridLimits.MaxRows}
          onChange={(rows) => updateGrid({ rows })}
        />
      </PropertiesField>
      <PropertiesField label={t("grid.columns")}>
        <NumberInput
          ariaLabel={t("grid.columns")}
          value={grid.columns}
          min={GridLimits.MinColumns}
          max={GridLimits.MaxColumns}
          onChange={(columns) => updateGrid({ columns })}
        />
      </PropertiesField>
      <PropertiesField label={t("grid.offsetX")}>
        <NumberInput
          ariaLabel={t("grid.offsetX")}
          value={grid.offsetX}
          min={GridLimits.MinOffset}
          max={GridLimits.MaxOffset}
          suffix="px"
          onChange={(offsetX) => updateGrid({ offsetX })}
        />
      </PropertiesField>
      <PropertiesField label={t("grid.offsetY")}>
        <NumberInput
          ariaLabel={t("grid.offsetY")}
          value={grid.offsetY}
          min={GridLimits.MinOffset}
          max={GridLimits.MaxOffset}
          suffix="px"
          onChange={(offsetY) => updateGrid({ offsetY })}
        />
      </PropertiesField>
      <PropertiesField label={t("grid.padding")}>
        <NumberInput
          ariaLabel={t("grid.padding")}
          value={grid.padding}
          min={GridLimits.MinPadding}
          max={GridLimits.MaxPadding}
          suffix="px"
          onChange={(padding) => updateGrid({ padding })}
        />
      </PropertiesField>
    </CollapsibleSection>
  );
};
