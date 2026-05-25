/// <reference lib="webworker" />

import { EventNames } from "@/lib/constants/events.constants";
import { ParseSheetRequestKind, ParseSheetResponseKind } from "@/lib/constants/sheet.constants";
import type { ParseSheetRequest, ParseSheetResponse } from "@/types/grid";

self.addEventListener(EventNames.Message, async (event: MessageEvent<ParseSheetRequest>) => {
  const data = event.data;
  if (data.kind !== ParseSheetRequestKind.Parse) {
    return;
  }

  try {
    const bitmap = await createImageBitmap(data.file);
    const response: ParseSheetResponse = {
      kind: ParseSheetResponseKind.Ok,
      id: data.id,
      width: bitmap.width,
      height: bitmap.height,
    };
    bitmap.close();
    (self as DedicatedWorkerGlobalScope).postMessage(response);
  } catch (caught) {
    const response: ParseSheetResponse = {
      kind: ParseSheetResponseKind.Error,
      id: data.id,
      message: caught instanceof Error ? caught.message : "Unknown decode error",
    };
    (self as DedicatedWorkerGlobalScope).postMessage(response);
  }
});
