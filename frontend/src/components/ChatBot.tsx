import React, { useEffect, useState } from "react";
import styled from "styled-components";

// 🟡 Bottone flottante
const ToggleButton = styled.button`
  position: fixed;
  bottom: 24px;
  right: 24px;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background-color: #00c6d6;
  color: white;
  font-size: 24px;
  border: none;
  cursor: pointer;
  z-index: 1001;

  @media (max-width: 768px) {
    display: none;
  }

  &:hover {
    background-color: #009cab;
  }
`;

// 🟢 Card chatbot grande
const ChatbotWrapper = styled.div`
  position: fixed;
  bottom: 90px;
  right: 24px;
  width: 380px;
  height: 500px;
  background-color: #ffffff;
  border-radius: 20px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.25);
  display: flex;
  flex-direction: column;
  z-index: 1000;
  overflow: hidden;

  @media (max-width: 768px) {
    display: none;
  }
`;

const Header = styled.div`
  background-color: #00c6d6;
  color: white;
  padding: 1rem;
  font-weight: bold;
  font-size: 1.1rem;
  text-align: center;
`;

const Messages = styled.div`
  flex: 1;
  padding: 1rem;
  overflow-y: auto;
  background-color: #f5f5f5;
`;

const Message = styled.div<{ from: "user" | "bot" }>`
  margin: 0.5rem 0;
  align-self: ${props => (props.from === "user" ? "flex-end" : "flex-start")};
  background-color: ${props => (props.from === "user" ? "#d1f7ff" : "#e1e1e1")};
  padding: 0.6rem 1rem;
  border-radius: 16px;
  max-width: 85%;
  text-align: ${props => (props.from === "user" ? "right" : "left")};
`;

const InputWrapper = styled.div`
  display: flex;
  padding: 1rem;
  border-top: 1px solid #ddd;
  background-color: white;
`;

const Input = styled.input`
  flex: 1;
  border-radius: 20px;
  border: 1px solid #ccc;
  padding: 0.6rem 1rem;
  outline: none;
`;

const SendButton = styled.button`
  margin-left: 0.5rem;
  background-color: #00c6d6;
  color: white;
  border: none;
  border-radius: 20px;
  padding: 0.6rem 1rem;
  cursor: pointer;

  &:hover {
    background-color: #009cab;
  }
`;

const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ text: string; from: "user" | "bot" }[]>([]);
  const [input, setInput] = useState("");

  // ✨ Saluto iniziale quando si apre (una sola volta se lista vuota)
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        {
          text: "Ciao! Sono Fox AI. Come posso aiutarti oggi? 🦊",
          from: "bot",
        },
      ]);
    }
  }, [isOpen]);

  // 💬 Invia messaggio al backend
  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { text: input, from: "user" as const };
    setMessages(prev => [...prev, userMessage]);
    setInput("");

    const token = localStorage.getItem("token");

    try {
      const response = await fetch("http://localhost:3001/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ message: input }),
      });

      const data = await response.json();
      const botMessage = { text: data.reply, from: "bot" as const };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      setMessages(prev => [
        ...prev,
        { text: "Errore di rete 😓", from: "bot" },
      ]);
    }
  };

  // 📜 Recupera la cronologia dal backend
  const fetchHistory = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const res = await fetch("http://localhost:3001/chat/history", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      const messagesFormatted = data.messages.map((m: any) => ({
        text: m.content,
        from: m.role === "user" ? "user" : "bot",
      }));

      setMessages(messagesFormatted);
    } catch (err) {
      console.error("Errore caricamento cronologia:", err);
    }
  };

  return (
    <>
      {isOpen && (
        <ChatbotWrapper>
          <Header>🦊 Fox AI - Assistenza</Header>
          <Messages>
            {messages.map((msg, i) => (
              <Message key={i} from={msg.from}>
                {msg.text}
              </Message>
            ))}
          </Messages>
          <InputWrapper>
            <Input
              placeholder="Scrivi qualcosa..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && sendMessage()}
            />
            <SendButton onClick={sendMessage}>Invia</SendButton>
            <SendButton onClick={fetchHistory}>🕘 Cronologia</SendButton>
          </InputWrapper>
        </ChatbotWrapper>
      )}

      <ToggleButton onClick={() => setIsOpen(prev => !prev)}>
        🦊
      </ToggleButton>
    </>
  );
};

export default ChatBot;
