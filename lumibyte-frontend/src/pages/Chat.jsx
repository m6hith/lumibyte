import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { getSessionHistory } from "../api/sessions";
import { sendMessage } from "../api/messages";
import Sidebar from "../components/Sidebar";
import ChatInput from "../components/ChatInput";
import MessageItem from "../components/MessageItem";
import TableView from "../components/TableView";
import { ThemeContext } from "../context/ThemeContext";

function Chat() {
  const { sessionId } = useParams();
  const [session, setSession] = useState(null);
  const { toggleTheme } = useContext(ThemeContext);

  const load = async () => {
    const data = await getSessionHistory(sessionId);
    setSession(data);
  };

  const onSend = async (q) => {
    await sendMessage(sessionId, q);
    load();
  };

  useEffect(() => {
    load();
  }, [sessionId]);

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 flex flex-col h-screen">
        <div className="p-4 border-b flex justify-between dark:bg-gray-900">
          <div className="font-bold">Chat</div>
          <button
            onClick={toggleTheme}
            className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded"
          >
            Theme
          </button>
        </div>

        <div className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900">
          {session &&
            session.messages.map((m) => (
              <div key={m.messageId}>
                <MessageItem msg={m} />
                <TableView table={m.table} />
              </div>
            ))}
        </div>

        <ChatInput onSend={onSend} />
      </div>
    </div>
  );
}

export default Chat;
