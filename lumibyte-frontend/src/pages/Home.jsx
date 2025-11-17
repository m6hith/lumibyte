import { useNavigate } from "react-router-dom";
import { createSession } from "../api/sessions";

function Home() {
  const navigate = useNavigate();

  const start = async () => {
    const s = await createSession();
    navigate(`/chat/${s.sessionId}`);
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100 dark:bg-gray-900">
      <button
        onClick={start}
        className="px-6 py-3 bg-blue-600 text-white rounded"
      >
        Start New Chat
      </button>
    </div>
  );
}

export default Home;
