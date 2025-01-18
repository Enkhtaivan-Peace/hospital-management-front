import React, { useState } from "react";
import { Avatar, Input, List, Card, Typography, Space } from "antd";
import { UserOutlined, SendOutlined } from "@ant-design/icons";

const { Text } = Typography;

const ChatUI: React.FC = () => {
  const [messages, setMessages] = useState([
    { id: 1, sender: "John", message: "Hi, how are you?", isMine: false },
    { id: 2, sender: "Me", message: "I'm good, thanks! What about you?", isMine: true },
    { id: 3, sender: "John", message: "Doing great, thanks for asking.", isMine: false },
  ]);
  const [inputValue, setInputValue] = useState("");

  const sendMessage = () => {
    if (inputValue.trim()) {
      setMessages([...messages, { id: Date.now(), sender: "Me", message: inputValue, isMine: true }]);
      setInputValue("");
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "20px auto", padding: "10px" }}>
      <Card title="Chat" style={{ borderRadius: 8, height: "500px", display: "flex", flexDirection: "column" }}>
        <div style={{ flexGrow: 1, overflowY: "auto", padding: "10px 0" }}>
          <List
            dataSource={messages}
            renderItem={(item) => (
                <List.Item
                style={{
                  justifyContent: item.isMine ? "flex-end" : "flex-start",
                  textAlign: item.isMine ? "right" : "left",
                  marginBottom: "10px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: item.isMine ? "row-reverse" : "row",
                    maxWidth: "75%",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  {!item.isMine && <Avatar icon={<UserOutlined />} />}
                  <Card
                    style={{
                      borderRadius: 8,
                      backgroundColor: item.isMine ? "#1890ff" : "#f5f5f5",
                      color: item.isMine ? "#fff" : "#000",
                    }}
                  >
                    <Text>{item.message}</Text>
                  </Card>
                </div>
              </List.Item>
            )}
          />
        </div>
        <Input
          placeholder="Type a message"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onPressEnter={sendMessage}
          addonAfter={<SendOutlined onClick={sendMessage} style={{ cursor: "pointer" }} />}
        />
      </Card>
    </div>
  );
};

export default ChatUI;
