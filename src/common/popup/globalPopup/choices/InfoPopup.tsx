import React from "react";
import { useGlobalPopupCtx } from "../useGlobalPopupCtx";
import GlobalMainPopup from "../GlobalMainPopup";

function InfoPopup(): JSX.Element {
  const { hideGlobalPopup, hideAllGlobalPopups } = useGlobalPopupCtx();
  return (
    <GlobalMainPopup title="Info popup">
      <p className="text-pink">ongoo awch bnaa</p>
      <div className="flex flex-col gap-10">
        <button onClick={hideGlobalPopup}>hide this popup</button>
        <button onClick={hideAllGlobalPopups}>hide all popups!!</button>
      </div>
    </GlobalMainPopup>
  );
}

export default InfoPopup;
