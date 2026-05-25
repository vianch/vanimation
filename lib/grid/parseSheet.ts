import { EventNames } from "@/lib/constants/events.constants";
import { ParseSheetRequestKind, ParseSheetResponseKind } from "@/lib/constants/sheet.constants";
import type { ParsedSheet, ParseSheetRequest, ParseSheetResponse } from "@/types/grid";

const newRequestId = (): string =>
  globalThis.crypto?.randomUUID?.() ?? `parse-${Date.now()}-${Math.random()}`;

export const parseSheetFile = async (file: File): Promise<ParsedSheet> => {
  const worker = new Worker(new URL("../../workers/parseSheet.worker.ts", import.meta.url), {
    type: "module",
  });

  const id = newRequestId();

  const result = await new Promise<ParsedSheet>((resolve, reject) => {
    const onMessage = (event: MessageEvent<ParseSheetResponse>) => {
      if (event.data.id !== id) {
        return;
      }
      if (event.data.kind === ParseSheetResponseKind.Ok) {
        resolve({
          url: URL.createObjectURL(file),
          width: event.data.width,
          height: event.data.height,
          fileName: file.name,
        });
      } else if (event.data.kind === ParseSheetResponseKind.Error) {
        reject(new Error(event.data.message));
      }
    };

    worker.addEventListener(EventNames.Message, onMessage, { once: true });
    worker.addEventListener(
      EventNames.Error,
      (errorEvent) => reject(new Error(errorEvent.message || "Worker error")),
      { once: true },
    );

    const request: ParseSheetRequest = {
      kind: ParseSheetRequestKind.Parse,
      id,
      file,
    };
    worker.postMessage(request);
  });

  worker.terminate();
  return result;
};
