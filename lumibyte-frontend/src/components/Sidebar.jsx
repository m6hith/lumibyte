import { useEffect, useState } from "react";
import { getSessions, createSession } from "../api/sessions";
import { Link, useNavigate } from "react-router-dom";

function Sidebar() {
  const [sessions, setSessions] = useState([]);
  const [open, setOpen] = useState(true);
  const navigate = useNavigate();

  const load = async () => {
    const data = await getSessions();
    setSessions(data);
  };

  const newChat = async () => {
    const s = await createSession();
    navigate(`/chat/${s.sessionId}`);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div
      className={`${
        open ? "w-64" : "w-16"
      } bg-gray-900 dark:bg-gray-800 text-white h-screen p-4 transition-all`}
    >
      <button onClick={() => setOpen(!open)} className="mb-4">
        ☰
      </button>
      <button
        onClick={newChat}
        className="bg-blue-500 px-3 py-2 rounded w-full mb-4"
      >
        New Chat
      </button>
      <div className="space-y-2 overflow-y-auto h-[80vh]">
        {sessions.map((s) => (
          <Link
            key={s.sessionId}
            to={`/chat/${s.sessionId}`}
            className="block bg-gray-700 p-2 rounded"
          >
            {open ? s.title : "•"}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Sidebar;
