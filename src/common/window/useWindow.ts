/**
 * @createdBy Phill Anderson 2022/02/27
 */
import { useEffect, useState } from "react";
import { debounce } from "@/common/delay/timer";
import { useAdminGlobalCtx } from "../global/useAdminGlobalCtx";
import { breakpoints } from "../constants";

export interface BrowserWindow {
  innerWidth: number | null;
  innerHeight: number | null;
  scrollHeight: number | null;
}

function useWindow() {
  const { browserWindow, setBrowserWindow } = useAdminGlobalCtx();

  const isLg: boolean = browserWindow.innerWidth! > breakpoints.md;

  function handleWindowResize() {
    const body = document.getElementById("body") as HTMLBodyElement;
    setBrowserWindow((prev) => ({
      ...prev,
      innerWidth: window.innerWidth,
      innerHeight: window.innerHeight,
      scrollHeight: body.scrollHeight,
    }));
  }

  useEffect(() => {
    handleWindowResize();
    const debouncedHandleWindowSize = debounce(() => handleWindowResize(), 500);
    window.addEventListener("resize", debouncedHandleWindowSize);

    return () => {
      window.removeEventListener("resize", debouncedHandleWindowSize);
    };
  }, []);

  return { browserWindow, isLg };
}

export default useWindow;
