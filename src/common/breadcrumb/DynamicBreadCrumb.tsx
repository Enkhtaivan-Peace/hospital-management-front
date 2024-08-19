"use client";
import React from "react";
import { Breadcrumb } from "antd";
import { HomeOutlined } from "@ant-design/icons";
import Link from "next/link";
import { usePathname } from "next/navigation";

function DynamicBreadCrumb() {
  const pathname = usePathname();
  const pathnames = pathname.split("/").filter((x) => x);

  const renderItems = () => {
    return pathnames.map((item, idx) => {
      const isFirst = idx === 0;
      const isLast = idx === pathnames.length - 1;
      const href = `/${pathnames.slice(0, idx + 1).join("/")}`;

      if (!isFirst && !isLast) {
        return (
          <Breadcrumb.Item key={item + "-" + idx}>
            <Link href={href}>{item}</Link>
          </Breadcrumb.Item>
        );
      }

      return <Breadcrumb.Item key={item + "-" + idx}>{item}</Breadcrumb.Item>;
    });
  };

  return (
    <Breadcrumb key={"base-breadcrumb"} style={{ margin: "16px 0" }}>
      <Breadcrumb.Item key={"home-breadcrumb"}>
        <HomeOutlined />
      </Breadcrumb.Item>
      {renderItems()}
    </Breadcrumb>
  );
}

export default DynamicBreadCrumb;
