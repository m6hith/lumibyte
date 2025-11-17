import { useState } from "react";

function ChatInput({ onSend }) {
  const [text, setText] = useState("");

  const submit = () => {
    if (!text.trim()) return;
    onSend(text);
    setText("");
  };

  return (
    <div className="flex p-4 gap-2 border-t bg-white dark:bg-gray-900">
      <input
        className="flex-1 border p-2 rounded dark:bg-gray-700"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Ask something..."
      />
      <button onClick={submit} className="px-4 bg-blue-600 text-white rounded">
        Send
      </button>
    </div>
  );
}

export default ChatInput;
