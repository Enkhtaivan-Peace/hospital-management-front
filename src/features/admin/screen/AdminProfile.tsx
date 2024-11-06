"use client";
import React, { useEffect, useState } from "react";
import { Button, Spin, Switch } from "antd";
import { MANAGE_CACHE, ManageQuery } from "@/features/manage/manage.query";
import { displayJson } from "@/common/utils";
import { message } from "antd";

import { Typography } from "antd/lib";
import { useQueryClient } from "@tanstack/react-query";
import PurchaseInfoSettingsModal from "./PurchaseInfoSettings.modal";
import { IManage } from "@/features/manage/_types";
const { Title } = Typography;
function AdminProfile() {
  const queryClient = useQueryClient();
  const cachedManageData: TRes<IManage> | undefined = queryClient.getQueryData([
    MANAGE_CACHE,
  ]);
  const [isWarning, setIsWarning] = useState(false);
  const [isAccept, setIsAccept] = useState(false);

  const editMutation = ManageQuery.useEdit(1);

  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (cachedManageData?.data?.isAccept !== undefined) {
      setIsAccept(cachedManageData.data?.isAccept);
      setIsWarning(cachedManageData.data?.isWarning);
    }
  }, [cachedManageData]);

  const handleIsAccept = (checked: boolean) => {
    editMutation.mutate(
      {
        isAccept: checked,
      },
      {
        onSuccess: () => {
          setIsAccept(checked);
          message.success(
            `Бусад хэрэглэг${checked ? "чид" : "чээс"} UI - г ${
              checked ? "харуулна" : "нууна"
            }!`
          );
        },
      }
    );
  };

  const handleIsWarning = (checked: boolean) => {
    editMutation.mutate(
      {
        isWarning: checked,
      },
      {
        onSuccess: () => {
          setIsWarning(checked);
          message.success(
            `Төлбөр төлөх тухай сануулга ${checked ? "нээгдлээ" : "хаагдлаа"}!`
          );
        },
      }
    );
  };
  return (
    <div className="flex flex-col gap-5">
      <div className="flex gap-5 items-center">
        <Title type="warning" level={4}>
          Төлбөр төлөх тухай сануулгыг харуулах уу?
        </Title>
        <Switch
          checked={isWarning}
          onChange={handleIsWarning}
          checkedChildren="тийм"
          unCheckedChildren="үгүй"
        />
        <Button type="default" size="small" onClick={() => setOpen(true)}>
          Сануулгын тохиргоо
        </Button>
      </div>
      <div className="flex gap-5 items-center">
        <Title type="warning" level={4}>
          Crud, editor, writer, observer эрхтэй хэрэглэгч нарт UI - г үзүүлэх
          үү?
        </Title>
        <Switch
          checked={isAccept}
          onChange={handleIsAccept}
          checkedChildren="тийм"
          unCheckedChildren="үгүй"
        />
      </div>
      {/* {displayJson(cachedManageData)} */}
      <PurchaseInfoSettingsModal
        open={open}
        setOpen={setOpen}
        initialValues={cachedManageData?.data}
      />
    </div>
  );
}

export default AdminProfile;
