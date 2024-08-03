/**
 * @createdBy Phill Anderson 2024/04/08
 */
import React, { ReactNode } from "react";
import { useGlobalPopupCtx } from "./useGlobalPopupCtx";
import { Button, Modal } from "antd";

interface IMainPopup {
  children: ReactNode;
  width?: number;
  maxWidth?: number;
  title: string;
}

function GlobalMainPopup({ children, title }: IMainPopup) {
  const { open, setOpen } = useGlobalPopupCtx();

  return (
    <Modal
      title={title}
      open={open}
      onOk={() => setOpen(false)}
      onCancel={() => setOpen(false)}
    >
      {children}
    </Modal>
  );
}
export default GlobalMainPopup;
