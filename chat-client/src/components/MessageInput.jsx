import { useState, useEffect } from "react";

export default function MessageInput({ onSend, editing, cancelEdit }) {
  const [text, setText] = useState("");

  useEffect(() => {
    if (editing) {
      setText(editing.text);
    } else {
      setText("");
    }
  }, [editing]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onSend(text.trim());
      setText("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="message-input" style={{ marginTop: "10px", display: "flex", gap: "10px" }}>
      <input
        type="text"
        placeholder={editing ? "Редактировать сообщение..." : "Введите сообщение..."}
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{
          flex: 1,
          padding: "10px",
          borderRadius: "6px",
          border: "1px solid #ccc"
        }}
      />
      <button type="submit" style={{ padding: "10px 15px" }}>
        {editing ? "Сохранить" : "Отправить"}
      </button>
      {editing && (
        <button type="button" onClick={cancelEdit} style={{ padding: "10px 15px", backgroundColor: "#eee" }}>
          Отмена
        </button>
      )}
    </form>
  );
}
