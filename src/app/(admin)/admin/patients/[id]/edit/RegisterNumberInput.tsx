"use client";
import { InputNumber, Select, Space } from "antd";
import React from "react";
import { alphabets } from "@/features/patient/_alphabets";

type FieldType = {
  firstName: string;
  lastName: string;
  gender: string;
  age: number;
  registerNumber: string;
  phone: string;
  address: string;
  desc?: string;
};

export const RegisterNumberInput = ({
  firstSelectValue,
  setFirstSelectValue,
  secondSelectValue,
  setSecondSelectValue,
  registrationNumberInput,
  setRegistrationNumberInput,
}: {
  firstSelectValue: string;
  setFirstSelectValue: (value: string) => void;
  secondSelectValue: string;
  setSecondSelectValue: (value: string) => void;
  registrationNumberInput: string;
  setRegistrationNumberInput: (value: string) => void;
}) => {
  const handleSelectChange = (value: string, selectNumber: number) => {
    if (selectNumber === 1) {
      setFirstSelectValue(value);
    } else {
      setSecondSelectValue(value);
    }
  };

  const handleNumberChange = (value: any) => {
    const stringValue = value?.toString() || "";
    if (stringValue.length <= 8) {
      setRegistrationNumberInput(stringValue);
    }
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLDivElement>,
    selectNumber: number
  ) => {
    const key = event.key.toUpperCase();
    const alphabetOption = alphabets.find((option) => option.value === key);

    if (alphabetOption) {
      event.preventDefault();
      handleSelectChange(alphabetOption.value, selectNumber);
    }
  };

  return (
    <Space>
      <Select
        value={firstSelectValue}
        style={{ width: 56 }}
        options={alphabets}
        placeholder="Select"
        onChange={(value) => handleSelectChange(value, 1)}
        onKeyDown={(event) => handleKeyDown(event, 1)}
      />
      <Select
        value={secondSelectValue}
        style={{ width: 56 }}
        options={alphabets}
        placeholder="Select"
        onChange={(value) => handleSelectChange(value, 2)}
        onKeyDown={(event) => handleKeyDown(event, 2)}
      />
      <InputNumber
        maxLength={8}
        placeholder="12345678"
        value={registrationNumberInput}
        onChange={handleNumberChange}
        min={0}
        max={99999999}
        style={{ width: "100%" }}
      />
    </Space>
  );
};
