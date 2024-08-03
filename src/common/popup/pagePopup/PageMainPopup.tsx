/**
 * @createdBy Phill Anderson 2024/04/08
 */
import React, { ReactNode } from "react";
import { usePagePopupCtx } from "./usePagePopupCtx";
import { Button, Modal } from "antd";

interface IMainPopup {
  children: ReactNode;
  width?: number;
  maxWidth?: number;
  title: string;
}

function PageMainPopup({ children, title }: IMainPopup) {
  const { open, setOpen } = usePagePopupCtx();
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

export default PageMainPopup;
