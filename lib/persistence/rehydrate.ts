import { EmptyProject } from "@/lib/constants/project.constants";
import { BlobUrlScheme } from "@/lib/constants/sheet.constants";
import type { Project } from "@/types/domain";

export const dropBlobUrl = (project: Project): Project => {
  if (project.spriteUrl.startsWith(BlobUrlScheme)) {
    return { ...EmptyProject };
  }
  return project;
};
