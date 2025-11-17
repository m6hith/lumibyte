function MessageItem({ msg }) {
  return (
    <div className="p-4 border-b dark:border-gray-700">
      <div className="font-bold">{msg.role === "user" ? "You" : "AI"}</div>
      <div>{msg.text}</div>
    </div>
  );
}

export default MessageItem;
