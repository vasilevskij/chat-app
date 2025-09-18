export default function MessageItem({ msg, currentUser, onEdit, onDelete }) {
  const isOwn = msg.nickname === currentUser;
  const date = new Date(msg.createdAt).toLocaleString("ru-RU", {
    hour: "2-digit",
    minute: "2-digit",
    day: "2-digit",
    month: "2-digit"
  });

  return (
    <div
      className="message-item"
      style={{
        backgroundColor: isOwn ? "#d1f7c4" : "#f0f0f0",
        alignSelf: isOwn ? "flex-end" : "flex-start",
        borderRadius: "8px",
        padding: "10px",
        margin: "5px",
        maxWidth: "60%"
      }}
    >
     <div className={`message-item ${isOwn ? "mine" : "other"}`}>
  <div className="message-header">
    <strong>{msg.nickname}</strong>
    <span className="message-date">{date}</span>
  </div>
  <div className="message-text">{msg.text}</div>
  {isOwn && (
    <div className="message-actions">
      <button onClick={() => onEdit(msg)}>✏️</button>
      <button onClick={() => onDelete(msg._id)}>🗑️</button>
    </div>
  )}
</div>

  );
}
