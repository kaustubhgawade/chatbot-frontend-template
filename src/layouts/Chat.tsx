import { ArrowUp, Bot, User, Loader2 } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import { queryChat } from "../services/api";
import { useToast } from "../components/Toast";
import ReactMarkdown from "react-markdown";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function ChatLayout() {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleInput = () => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.style.height = "auto";
    textarea.style.height = `${textarea.scrollHeight}px`;
  };

  const handleSend = async () => {
    const prompt = input.trim();
    if (!prompt || loading) return;

    // Add user message
    const userMessage: Message = { role: "user", content: prompt };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    // Reset textarea height
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }

    setLoading(true);

    try {
      const result = await queryChat(prompt);

      if (result.status === "Success") {
        const aiMessage: Message = {
          role: "assistant",
          content: result.data?.response || result.message || "No response",
        };
        setMessages((prev) => [...prev, aiMessage]);
      } else {
        showToast(result.message || "Something went wrong", "error");
      }
    } catch {
      showToast("Server error. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex-1 bg-[#010100] text-white flex flex-col">
      {/* TOP */}
      <div className="h-14 flex items-center px-6">
        <h1 className="text-lg font-semibold text-white tracking-tight">
          RAG AI
        </h1>
      </div>

      {/* CHAT AREA */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        {messages.length === 0 ? (
          /* EMPTY STATE */
          <div className="h-full flex flex-col items-center justify-center px-4">
            <h1 className="text-3xl font-semibold mb-3">
              What can I help with?
            </h1>
            <p className="text-zinc-500 text-sm">
              Upload files and ask questions about them.
            </p>
          </div>
        ) : (
          /* MESSAGES */
          <div className="max-w-3xl mx-auto space-y-6">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex gap-3 ${msg.role === "user" ? "justify-end" : ""}`}
              >
                {msg.role === "assistant" && (
                  <div className="h-8 w-8 rounded-full bg-[#0169cc] flex items-center justify-center shrink-0">
                    <Bot size={16} />
                  </div>
                )}

                <div
                  className={`
                    px-4 py-3 max-w-[65%] text-sm leading-relaxed break-words
                    ${
                      msg.role === "user"
                        ? "bg-zinc-800 rounded-2xl rounded-tr-sm"
                        : "bg-zinc-900 border border-zinc-800 rounded-2xl rounded-tl-sm"
                    }
                  `}
                >
                  {msg.role === "assistant" ? (
                    <div className="prose prose-invert prose-sm max-w-none">
                      <ReactMarkdown>{msg.content}</ReactMarkdown>
                    </div>
                  ) : (
                    <p>{msg.content}</p>
                  )}
                </div>

                {msg.role === "user" && (
                  <div className="h-8 w-8 rounded-full bg-zinc-700 flex items-center justify-center shrink-0">
                    <User size={16} />
                  </div>
                )}
              </div>
            ))}

            {/* Loading indicator */}
            {loading && (
              <div className="flex gap-3">
                <div className="h-8 w-8 rounded-full bg-[#0169cc] flex items-center justify-center shrink-0">
                  <Bot size={16} />
                </div>
                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl rounded-tl-sm px-4 py-3">
                  <Loader2 size={18} className="animate-spin text-zinc-400" />
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>
        )}
      </div>

      {/* INPUT AREA */}
      <div className="p-4">
        <div className="max-w-3xl mx-auto">
          <div
            className="
              bg-zinc-900
              border border-zinc-800
              rounded-3xl
              pl-6 pr-2 py-2
              flex items-end gap-3
              shadow-[0_0_15px_rgba(255,255,255,0.04),0_0_3px_rgba(255,255,255,0.06)]
            "
          >
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onInput={handleInput}
              onKeyDown={handleKeyDown}
              placeholder="Ask anything..."
              rows={1}
              className="
                flex-1
                bg-transparent
                resize-none
                outline-none
                text-lg
                placeholder:text-zinc-500
                max-h-[15rem]
                overflow-y-auto
                py-2
              "
            />

            <button
              onClick={handleSend}
              disabled={!input.trim() || loading}
              className={`
                h-10 w-10
                rounded-full
                flex items-center justify-center
                transition
                shrink-0
                mb-1
                ${
                  input.trim() && !loading
                    ? "bg-white text-black hover:opacity-90 cursor-pointer"
                    : "bg-zinc-700 text-zinc-500 cursor-not-allowed"
                }
              `}
            >
              <ArrowUp size={20} />
            </button>
          </div>

          <p className="text-xs text-zinc-600 text-center mt-2">
            AI can make mistakes. Verify important information.
          </p>
        </div>
      </div>
    </div>
  );
}
