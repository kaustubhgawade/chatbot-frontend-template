import { Bot, Plus, Upload, PanelLeft } from "lucide-react";

import { useState } from "react";

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  const handleAddFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;

    if (!files) return;

    setSelectedFiles(Array.from(files));
    console.log("Frontend Files:", files);
  };

  const handleUploadFiles = async () => {
    if (!selectedFiles.length) return;

    const formData = new FormData();

    selectedFiles.forEach((file) => {
      formData.append("files", file);
    });

    try {
      console.log("Uploading...");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div
      className={`
        bg-[#010100]
        border-r border-zinc-900
        flex flex-col
        overflow-hidden
        transition-all duration-300 ease-in-out
        ${collapsed ? "w-14" : "w-[360px]"}
      `}
    >
      {/* TOP NAV */}
      <div className="h-14 min-h-14 px-4 flex items-center justify-between">
        {!collapsed && (
          <div
            className={`
              flex items-center gap-2 text-white
              transition-opacity duration-200
              ${collapsed ? "opacity-0" : "opacity-100"}
            `}
          >
            <Bot size={22} className="text-white" />
          </div>
        )}

        <button
          onClick={() => setCollapsed(!collapsed)}
          className={`
            text-zinc-400 hover:text-white transition
            ${collapsed ? "mx-auto" : ""}
          `}
        >
          <PanelLeft size={20} />
        </button>
      </div>

      {/* ACTION BUTTONS */}
      {!collapsed && (
        <div
          className={`
            flex-1 flex flex-col justify-end p-4 gap-3
            transition-opacity duration-100
            ${collapsed ? "opacity-0" : "opacity-100"}
          `}
        >
          <button
            className="
    relative flex items-center gap-2 px-4 py-3 rounded-xl
    transition text-white
    bg-zinc-800 hover:bg-zinc-700
    cursor-pointer overflow-hidden
  "
          >
            <Plus size={18} />

            <span className="text-sm font-medium">Add Files</span>

            <input
              type="file"
              multiple
              className="absolute inset-0 opacity-0 cursor-pointer"
              onChange={handleAddFiles}
            />
          </button>

          <button
            disabled={!selectedFiles.length}
            onClick={handleUploadFiles}
            className={`
    flex items-center gap-2 px-4 py-3 rounded-xl
    transition text-white
    ${
      selectedFiles.length
        ? "bg-[#0169cc] hover:bg-[#0157aa] cursor-pointer"
        : "bg-[#013b70] opacity-50 cursor-not-allowed"
    }
  `}
          >
            <Upload size={18} />

            <span className="text-sm font-medium">Upload Files</span>
          </button>
        </div>
      )}
    </div>
  );
}
