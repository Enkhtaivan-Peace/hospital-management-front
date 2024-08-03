"use client";
import React from "react";
import GlobalMainPopup from "../GlobalMainPopup";
import { useGlobalPopupCtx } from "../useGlobalPopupCtx";
import { GLOBAL_POPUP_TYPES } from "../globalPopupRegistration";
import { Button } from "antd";

function AlertPopup() {
  const { store, showGlobalPopup } = useGlobalPopupCtx();
  const message = store.popupProps.at(-1)?.popupProps.message;
  console.log("message: " + JSON.stringify(message));
  return (
    <GlobalMainPopup title="AlertPopup">
      <p>{message}</p>
      <Button onClick={() => showGlobalPopup(GLOBAL_POPUP_TYPES.INFO)}>
        Ok
      </Button>
    </GlobalMainPopup>
  );
}
export default AlertPopup;
