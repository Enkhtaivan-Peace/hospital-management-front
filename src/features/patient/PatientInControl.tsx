"use client";
import { Button, Flex, Switch } from "antd";
import React from "react";
import { useUpdatePatient } from "./patient.query";
import { useSession } from "next-auth/react";
function PatientInControl({
  id,
  isInControl,
  isListFetch,
}: {
  id: number;
  isInControl: boolean;
  isListFetch?: boolean;
}) {
  const { data: session, status } = useSession();
  const updatePatient = useUpdatePatient({
    id,
    isReFetch: true,
    isListFetch,
    msg: {
      successMsg: isInControl
        ? "Үйлчлүүлэгчийг хяналтаас гаргалаа"
        : "Үйлчлүүлэгчийг хяналтад авлаа",
      type: "warning",
    },
  });

  const handleSwitchChange = (checked: boolean) => {
    updatePatient.mutate({
      isInControl: checked,
    });
  };
  return (
    <Flex gap={10}>
      {/* <Button
        size="small"
        type="primary"
        danger={isInControl}
        onClick={() => {
          updatePatient.mutate({
            isInControl: !isInControl,
          });
        }}
      >
        {isInControl ? "хяналтаас гаргах" : "хяналтад авах"}
      </Button> */}
      <Switch
        checked={isInControl}
        onChange={handleSwitchChange}
        checkedChildren="тийм"
        unCheckedChildren="үгүй"
        disabled={session?.user.role === "writer"}
      />
    </Flex>
  );
}

export default PatientInControl;
