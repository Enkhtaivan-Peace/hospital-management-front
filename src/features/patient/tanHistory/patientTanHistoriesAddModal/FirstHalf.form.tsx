"use client";
import React from "react";
import { CloseOutlined } from "@ant-design/icons";
import {
  Form,
  Select,
  Button,
  Typography,
  Row,
  Col,
  SelectProps,
  Switch,
} from "antd";
import { useQueryClient } from "@tanstack/react-query";
import { TAN_LIST_CACHE } from "@/features/tan/tan.query";

const { Title, Text } = Typography;

export type TDaruulga = "ус" | "шөл" | "зөгийн бал" | "хярам" | "цай" | "бурам";

function FirstHalfForm() {
  const [form] = Form.useForm();
  const queryClient = useQueryClient();
  const formData = form.getFieldsValue(); // Retrieve the form data
  console.log("Form Data:", formData); // Log the form data to the console

  // Fetch cached data
  const cachedData: any = queryClient.getQueryData([
    TAN_LIST_CACHE,
    { doSearch: false, limit: 1000, page: 1 },
  ]);

  const options: SelectProps["options"] = [];
  if (cachedData?.data) {
    for (const tan of cachedData.data) {
      options.push({
        label: tan.name,
        value: tan.id,
      });
    }
  }

  const daruulgaOptions: SelectProps["options"] = [
    { label: "ус", value: "ус" },
    { label: "шөл", value: "шөл" },
    { label: "зөгийн бал", value: "зөгийн бал" },
    { label: "хярам", value: "хярам" },
    { label: "цай", value: "цай" },
    { label: "бурам", value: "бурам" },
  ];

  // Handle select change and update Form.List items
  const handleChange = (
    value: number | string,
    fieldName: number,
    listKey: string,
    subFieldName: number,
    fieldKey: string // New parameter to distinguish between Tan and Daruulga
  ) => {
    form.setFieldsValue({
      items: form.getFieldValue("items").map((item: any, index: number) => {
        if (index === fieldName) {
          const list = item[listKey] || [];
          return {
            ...item,
            [listKey]: list.map((subItem: any, subIndex: number) => {
              if (subIndex === subFieldName) {
                return { ...subItem, [fieldKey]: value }; // Set the correct value based on the key
              }
              return subItem;
            }),
          };
        }
        return item;
      }),
    });
  };

  // Handle Switch change
  const handleSwitchChange = (
    checked: boolean,
    fieldName: number,
    subFieldName: number
  ) => {
    form.setFieldsValue({
      items: form.getFieldValue("items").map((item: any, index: number) => {
        if (index === fieldName) {
          const morningList = item.morningList || [];
          return {
            ...item,
            morningList: morningList.map((subItem: any, subIndex: number) => {
              if (subIndex === subFieldName) {
                return { ...subItem, switch: checked }; // Store the Switch state
              }
              return subItem;
            }),
          };
        }
        return item;
      }),
    });
  };

  const onSearch = (value: string) => {
    console.log("search:", value);
  };
  const onFinish = () => {
    const formData = form.getFieldsValue(); // Retrieve the form data
    console.log("Form Data:", formData); // Log the form data to the console
    // You can send formData to your API or perform any other actions here
  };
  return (
    <Form
      form={form}
      name="dynamic_form_complex"
      style={{ maxWidth: "100%", width: "100%" }}
      autoComplete="off"
      initialValues={{ items: [{}] }}
      onFinish={onFinish} // Add onFinish prop
    >
      <Form.List name="items">
        {(fields, { add, remove }) => (
          <div style={{ width: "100%" }} id="aaa">
            {fields.map((field) => (
              <Form.Item
                key={field.key}
                style={{
                  width: "100%",
                  background: "antiquewhite",
                  padding: "16px",
                  marginBottom: "20px",
                  borderRadius: "8px",
                }}
              >
                <Row gutter={24}>
                  {/* Morning Section */}
                  <Col span={8} style={{ borderRight: "1px solid gray" }}>
                    <Typography>Өглөө</Typography>
                    <Form.List name={[field.name, "morningList"]}>
                      {(subFields, subOpt) => (
                        <div>
                          {subFields.map((subField) => (
                            <Form.Item
                              key={subField.key}
                              name={[subField.name, "first"]}
                              style={{ marginBottom: "8px" }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  gap: "8px",
                                  alignItems: "center",
                                }}
                              >
                                <Select
                                  showSearch
                                  placeholder="Тан сонгоно уу"
                                  optionFilterProp="label"
                                  onChange={(value) =>
                                    handleChange(
                                      value,
                                      field.name,
                                      "morningList",
                                      subField.name,
                                      "first" // Set the Tan
                                    )
                                  }
                                  onSearch={onSearch}
                                  options={options}
                                  style={{ width: "100%" }}
                                />
                                <Select
                                  showSearch
                                  placeholder="даруулга сонгоно уу"
                                  optionFilterProp="label"
                                  onChange={(value) =>
                                    handleChange(
                                      value,
                                      field.name,
                                      "morningList",
                                      subField.name,
                                      "second" // Set the Daruulga
                                    )
                                  }
                                  onSearch={onSearch}
                                  options={daruulgaOptions}
                                  style={{ width: "100%" }}
                                />
                                <div
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "8px",
                                  }}
                                >
                                  <p className="text-xs">хоолны</p>
                                  <Switch
                                    size="default"
                                    checkedChildren="хойно"
                                    unCheckedChildren="өмнө"
                                    onChange={(checked) =>
                                      handleSwitchChange(
                                        checked,
                                        field.name,
                                        subField.name
                                      )
                                    }
                                  />
                                </div>
                                <CloseOutlined
                                  onClick={() => subOpt.remove(subField.name)}
                                />
                              </div>
                            </Form.Item>
                          ))}
                          <Button
                            type="dashed"
                            onClick={() => subOpt.add()}
                            block
                          >
                            Талбар нэмэх
                          </Button>
                        </div>
                      )}
                    </Form.List>
                  </Col>

                  {/* Afternoon Section */}
                  <Col span={8} style={{ borderRight: "1px solid gray" }}>
                    <Typography>Өдөр</Typography>
                    <Form.List name={[field.name, "afternoonList"]}>
                      {(subFields, subOpt) => (
                        <div>
                          {subFields.map((subField) => (
                            <Form.Item
                              key={subField.key}
                              name={[subField.name, "first"]}
                              style={{ marginBottom: "8px" }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  gap: "8px",
                                  alignItems: "center",
                                }}
                              >
                                <Select
                                  showSearch
                                  placeholder="Тан сонгоно уу"
                                  optionFilterProp="label"
                                  onChange={(value) =>
                                    handleChange(
                                      value,
                                      field.name,
                                      "afternoonList",
                                      subField.name,
                                      "first" // Set the Tan
                                    )
                                  }
                                  onSearch={onSearch}
                                  options={options}
                                  style={{ width: "100%" }}
                                />
                                <Select
                                  showSearch
                                  placeholder="даруулга сонгоно уу"
                                  optionFilterProp="label"
                                  onChange={(value) =>
                                    handleChange(
                                      value,
                                      field.name,
                                      "afternoonList",
                                      subField.name,
                                      "second" // Set the Daruulga
                                    )
                                  }
                                  onSearch={onSearch}
                                  options={daruulgaOptions}
                                  style={{ width: "100%" }}
                                />
                                <div
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "8px",
                                  }}
                                >
                                  <p className="text-xs">хоолны</p>
                                  <Switch
                                    size="default"
                                    checkedChildren="хойно"
                                    unCheckedChildren="өмнө"
                                    onChange={(checked) =>
                                      handleSwitchChange(
                                        checked,
                                        field.name,
                                        subField.name
                                      )
                                    }
                                  />
                                </div>
                                <CloseOutlined
                                  onClick={() => subOpt.remove(subField.name)}
                                />
                              </div>
                            </Form.Item>
                          ))}
                          <Button
                            type="dashed"
                            onClick={() => subOpt.add()}
                            block
                          >
                            Талбар нэмэх
                          </Button>
                        </div>
                      )}
                    </Form.List>
                  </Col>

                  {/* Evening Section */}
                  <Col span={8}>
                    <Typography>Орой</Typography>
                    <Form.List name={[field.name, "eveningList"]}>
                      {(subFields, subOpt) => (
                        <div>
                          {subFields.map((subField) => (
                            <Form.Item
                              key={subField.key}
                              name={[subField.name, "first"]}
                              style={{ marginBottom: "8px" }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  gap: "8px",
                                  alignItems: "center",
                                }}
                              >
                                <Select
                                  showSearch
                                  placeholder="Тан сонгоно уу"
                                  optionFilterProp="label"
                                  onChange={(value) =>
                                    handleChange(
                                      value,
                                      field.name,
                                      "eveningList",
                                      subField.name,
                                      "first" // Set the Tan
                                    )
                                  }
                                  onSearch={onSearch}
                                  options={options}
                                  style={{ width: "100%" }}
                                />
                                <Select
                                  showSearch
                                  placeholder="даруулга сонгоно уу"
                                  optionFilterProp="label"
                                  onChange={(value) =>
                                    handleChange(
                                      value,
                                      field.name,
                                      "eveningList",
                                      subField.name,
                                      "second" // Set the Daruulga
                                    )
                                  }
                                  onSearch={onSearch}
                                  options={daruulgaOptions}
                                  style={{ width: "100%" }}
                                />
                                <div
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "8px",
                                  }}
                                >
                                  <p className="text-xs">хоолны</p>
                                  <Switch
                                    size="default"
                                    checkedChildren="хойно"
                                    unCheckedChildren="өмнө"
                                    onChange={(checked) =>
                                      handleSwitchChange(
                                        checked,
                                        field.name,
                                        subField.name
                                      )
                                    }
                                  />
                                </div>
                                <CloseOutlined
                                  onClick={() => subOpt.remove(subField.name)}
                                />
                              </div>
                            </Form.Item>
                          ))}
                          <Button
                            type="dashed"
                            onClick={() => subOpt.add()}
                            block
                          >
                            Талбар нэмэх
                          </Button>
                        </div>
                      )}
                    </Form.List>
                  </Col>
                </Row>

                {/* <Form.Item>
                  <Button
                    type="dashed"
                    onClick={() => remove(field.name)}
                    block
                  >
                    Устгах
                  </Button>
                </Form.Item> */}
              </Form.Item>
            ))}
            {/* <Form.Item>
              <Button type="dashed" onClick={() => add()} block>
                Шинэ хэсэг нэмэх
              </Button>
            </Form.Item> */}
            <Form.Item>
              <Button type="dashed" block onClick={onFinish}>
                болсон
              </Button>
            </Form.Item>
          </div>
        )}
      </Form.List>
    </Form>
  );
}

export default FirstHalfForm;
