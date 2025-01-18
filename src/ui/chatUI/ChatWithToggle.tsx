import React, { useState, useRef, useEffect } from "react";
import { Button, Input, List, Card, Typography, Avatar, Badge } from "antd";
import { UserOutlined, SendOutlined } from "@ant-design/icons";

const { Text } = Typography;

const ChatWithToggle: React.FC = () => {
  const [isChatVisible, setIsChatVisible] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, sender: "John", message: "Hello!", isMine: false },
    { id: 2, sender: "Me", message: "Hi, how are you?", isMine: true },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [unreadCount, setUnreadCount] = useState(1); // Track unread messages count

  const chatRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  const toggleChat = () => {
    setIsChatVisible(prev => !prev);
    if (isChatVisible) {
      setUnreadCount(0); // Reset unread count when the chat is opened
    }
  };

  const sendMessage = () => {
    if (inputValue.trim()) {
      setMessages([
        ...messages,
        { id: Date.now(), sender: "Me", message: inputValue, isMine: true },
      ]);
      setInputValue("");
    }
  };

  const receiveMessage = (message: string) => {
    const newMessage = {
      id: Date.now(),
      sender: "John",
      message: message,
      isMine: false,
    };
    setMessages((prevMessages) => [...prevMessages, newMessage]);

    // If the message is not from "Me", increment the unread count
    if (!newMessage.isMine) {
      setUnreadCount((prevCount) => prevCount + 1);
    }
  };

  // Close the chat when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        chatRef.current && !chatRef.current.contains(event.target as Node) &&
        buttonRef.current && !buttonRef.current.contains(event.target as Node)
      ) {
        setIsChatVisible(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div  
        style={{
            position: "absolute",
            bottom: 10,
            left: 10,
        }}
    >
        <Badge
            count={unreadCount}
            >
            <Avatar
                src={`https://api.dicebear.com/7.x/miniavs/svg?seed=1`}
                onClick={toggleChat}
                style={{
                    cursor: "pointer",
                }}
            />
            </Badge>
      {isChatVisible && (
        <div
          ref={chatRef}
          style={{
            position: "fixed",
            bottom: "40px",
            left: "40px",
            width: "300px",
            height: "400px",
            border: "1px solid #ccc",
            borderRadius: "10px",
            background: "#fff",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
            display: "flex",
            flexDirection: "column",
            zIndex: 10000,
          }}
        >
          <div
            style={{
              flexGrow: 1,
              overflowY: "auto",
              padding: "10px",
            }}
          >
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
        </div>
      )}

      {/* Floating Button with Badge for unread messages */}
        <Button
          ref={buttonRef}
          type="primary"
          shape="circle"
          size="large"
          icon={isChatVisible ? "❌" : "💬"}
          onClick={toggleChat}
          style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
          }}
        />
     
    </div>
  );
};

export default ChatWithToggle;
