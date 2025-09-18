import { useEffect, useState, useRef } from "react";
import { io } from "socket.io-client";
import api from "../services/api";
import "./ChatWindow.scss";

const socket = io("http://localhost:5000");

export default function ChatWindow({ nickname }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const bottomRef = useRef(null);

  useEffect(() => {
    const loadMessages = async () => {
      try {
        const data = await api.getMessages();
        setMessages(data);
      } catch (err) {
        console.error("Ошибка загрузки:", err);
      }
    };

    loadMessages();

    socket.on("connect", () => {
      console.log("🟢 Socket подключён:", socket.id);
    });

    socket.on("newMessage", (msg) => {
      setMessages((prev) => [...prev, msg]);
      setTimeout(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 0);
    });

    return () => {
      socket.off("connect");
      socket.off("newMessage");
    };
  }, []);

  const handleSend = () => {
    if (!text.trim()) return;

    const msg = {
      nickname,
      text,
      createdAt: new Date().toISOString(),
      _id: Date.now().toString()
    };

    socket.emit("sendMessage", msg);
    setText("");
  };

  return (
    <div className="chat-window">
      <div className="chat-header">
        <h2 className="chat-title">Чат</h2>
      </div>

      <div className="chat-body">
        <div className="messages">
          {messages.length === 0 && (
            <div className="empty-chat">Нет сообщений</div>
          )}
          {messages.map((m) => (
            <div
              key={m._id}
              className={`message ${m.nickname === nickname ? "mine" : "other"}`}
            >
              <div className="nickname">{m.nickname}</div>
              <div className="text">{m.text}</div>
              <div className="meta">
                {new Date(m.createdAt).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit"
                })}
              </div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>
      </div>

      <div className="chat-input">
        <input
          type="text"
          placeholder="Введите сообщение..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button onClick={handleSend}>➤</button>
      </div>
    </div>
  );
}
