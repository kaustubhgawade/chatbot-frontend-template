import { ArrowUp } from "lucide-react";

export default function ChatLayout() {
  return (
    <div className="flex-1 bg-[#010100] text-white flex flex-col">
      {/* TOP */}
      <div className="h-14 flex items-center px-6">
        <h1 className="text-lg font-semibold text-white tracking-tight">
          RAG AI
        </h1>
      </div>

      {/* CHAT AREA */}
      <div className="flex-1 overflow-y-auto">
        {/* EMPTY STATE */}
        <div className="h-full flex flex-col items-center justify-center px-4">
          <h1 className="text-3xl font-semibold mb-3">What can I help with?</h1>

          <p className="text-zinc-500 text-sm">
            Upload files and ask questions about them.
          </p>
        </div>
      </div>

      {/* INPUT AREA */}
      <div className="p-4">
        <div className="max-w-4xl mx-auto">
          <div
            className="
            bg-zinc-900
            border border-zinc-800
            rounded-4xl
            px-2 py-2
            flex items-end gap-3
          "
          >
            <textarea
              placeholder="Ask anything..."
              rows={1}
              className="
                flex-1
                bg-transparent
                resize-none
                outline-none
                text-sm
                placeholder:text-zinc-500
                max-h-40
              "
            />

            <button
              className="
                h-8 w-8
                rounded-full
                bg-white
                text-black
                flex items-center justify-center
                hover:opacity-90
                transition
              "
            >
              <ArrowUp size={18} />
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
