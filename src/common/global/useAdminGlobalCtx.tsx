"use client";
import React, { createContext, useState, useContext, FC } from "react";
import { BrowserWindow } from "../window/useWindow";
// import { JsxChildren } from '../types/common'

interface IAdminGlobalCtx {
  adminGlobalItems: any;
  setAdminGlobalItems: React.Dispatch<React.SetStateAction<boolean>>;
  browserWindow: BrowserWindow;
  setBrowserWindow: React.Dispatch<React.SetStateAction<BrowserWindow>>;
}

const AdminGlobalContext = createContext<IAdminGlobalCtx>(
  {} as IAdminGlobalCtx
);

const AdminGlobalProvider: FC<JsxChildren> = ({ children }) => {
  const [adminGlobalItems, setAdminGlobalItems] = useState<any>();
  const [browserWindow, setBrowserWindow] = useState<BrowserWindow>({
    innerWidth: null,
    innerHeight: null,
    scrollHeight: null,
  });
  return (
    <AdminGlobalContext.Provider
      value={{
        adminGlobalItems,
        setAdminGlobalItems,
        browserWindow,
        setBrowserWindow,
      }}
    >
      {children}
    </AdminGlobalContext.Provider>
  );
};

const useAdminGlobalCtx = () => useContext(AdminGlobalContext);

export { AdminGlobalContext, AdminGlobalProvider, useAdminGlobalCtx };
