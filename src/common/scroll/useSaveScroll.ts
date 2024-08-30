"use client";
import React, { useEffect, useRef } from "react";

function useSaveScroll() {
  const scrollPositionRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      scrollPositionRef.current = window?.scrollY;
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return scrollPositionRef;
}

export default useSaveScroll;
