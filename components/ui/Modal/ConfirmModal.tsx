"use client";

import type { ReactElement } from "react";
import { Modal } from "@/components/ui/Modal/Modal";
import type { ConfirmModalProps } from "@/types/components";

export const ConfirmModal = ({
  acceptLabel,
  closeLabel,
  message,
  onAccept,
  onClose,
  open,
  title,
}: ConfirmModalProps): ReactElement | null => (
  <Modal
    open={open}
    title={title}
    onClose={onClose}
    onCancel={onClose}
    onAccept={onAccept}
    cancelLabel={closeLabel}
    acceptLabel={acceptLabel}
  >
    <p className="text-sm" style={{ color: "var(--color-ink)" }}>
      {message}
    </p>
  </Modal>
);
