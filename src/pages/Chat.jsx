import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { sendChatMessage } from "../services/api";

function Chat() {
  const { user } = useAuth();
  const isInvestor = user && user.role === "investor";

  // conversation will be built dynamically
  const [messages, setMessages] = useState([]);

  // greet startup owner when component mounts
  useEffect(() => {
    if (user && user.role === "startup" && messages.length === 0) {
      setMessages([
        { from: "ai", text: "Hello! I'm your AI customer support assistant. How can I help you today?" },
      ]);
    }
  }, [user]);
  const [input, setInput] = useState("");

  // send a message (startup owners only); calls backend AI route
  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const outgoing = { from: user.role, text: input };
    setMessages((prev) => [...prev, outgoing]);
    setInput("");

    if (user.role === "startup") {
      try {
        const data = await sendChatMessage(input);
        const replyText = data.reply || "(no response)";
        setMessages((prev) => [...prev, { from: "ai", text: replyText }]);
      } catch (err) {
        console.error("chat send error", err);
        // include specific message if available for easier debugging
        const errMsg = err.message || "unknown error";
        setMessages((prev) => [
          ...prev,
          { from: "ai", text: `Error contacting AI service: ${errMsg}` },
        ]);
      }
    }
  };

  return (
    <div className="bg-dark text-white min-vh-100">
      <div className="container py-5">
        <h2 className="mb-4">AI Customer Support Chat</h2>
        {isInvestor && (
          <p className="text-warning">
            The AI assistant is available only for startup owners. Investors can browse
            investments and message startups through the normal conversation flow.
          </p>
        )}

        <div
          className="border rounded bg-secondary p-3 mb-3"
          style={{ maxWidth: 600, margin: "0 auto" }}
        >
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`d-flex ${m.from === user.role ? "justify-content-end" : "justify-content-start"} mb-2`}
            >
              <div
                className={`p-2 rounded ${
                  m.from === user.role
                    ? "bg-primary text-white"
                    : m.from === "ai"
                    ? "bg-success text-white"
                    : "bg-light text-dark"
                }`}
                style={{ maxWidth: "80%" }}
              >
                {m.text}
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={sendMessage} className="d-flex justify-content-center">
          <input
            type="text"
            className="form-control me-2"
            style={{ maxWidth: 500 }}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isInvestor}
            placeholder={isInvestor ? "Unavailable for investors" : "Type your message..."}
          />
          <button type="submit" className="btn btn-primary" disabled={isInvestor}>
            Send
          </button>
        </form>
      </div>
    </div>
  );
}

export default Chat;
