"use client";
import { Dayjs } from "dayjs";
import React, {
  createContext,
  useState,
  useContext,
  FC,
  ReactNode,
} from "react";

interface IPatientCtx {
  createdAt: any;
  setCreatedAt: React.Dispatch<React.SetStateAction<any>>;
}

const PatientContext = createContext<IPatientCtx | undefined>(undefined);

interface PatientProviderProps {
  children: ReactNode;
}

const PatientProvider: FC<PatientProviderProps> = ({ children }) => {
  const [createdAt, setCreatedAt] = useState<Dayjs | null>(null);

  return (
    <PatientContext.Provider
      value={{
        createdAt,
        setCreatedAt,
      }}
    >
      {children}
    </PatientContext.Provider>
  );
};

const usePatientCtx = () => {
  const context = useContext(PatientContext);
  if (!context) {
    throw new Error("usePatientCtx must be used within a PatientProvider");
  }
  return context;
};

export { PatientContext, PatientProvider, usePatientCtx };
