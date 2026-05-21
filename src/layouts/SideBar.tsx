import { Bot, Plus, Upload, PanelLeft, X, FileText, Loader2 } from "lucide-react";

import { useState, useRef } from "react";
import { uploadFiles } from "../services/api";
import { useToast } from "../components/Toast";

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [btnHovered, setBtnHovered] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { showToast } = useToast();

  const handleAddFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;

    if (!files || files.length === 0) return;

    setSelectedFiles((prev) => [...prev, ...Array.from(files)]);
  };

  const handleAddClick = () => {
    // Reset input value before opening so same file triggers onChange
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
      fileInputRef.current.click();
    }
  };

  const removeFile = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleUploadFiles = async () => {
    if (!selectedFiles.length) return;

    setUploading(true);

    try {
      const result = await uploadFiles(selectedFiles);

      if (result.status === "Success") {
        const names = selectedFiles.map((f) => f.name);
        setUploadedFiles((prev) => [...prev, ...names]);
        setSelectedFiles([]);
        showToast(result.message || "Files uploaded successfully", "success");
      } else {
        showToast(result.message || "Upload failed", "error");
      }
    } catch {
      showToast("Server error. Please try again.", "error");
    } finally {
      setUploading(false);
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
          onMouseEnter={() => setBtnHovered(true)}
          onMouseLeave={() => setBtnHovered(false)}
          className={`
            transition
            ${collapsed ? "mx-auto text-white" : "text-zinc-400 hover:text-white"}
          `}
        >
          {collapsed && !btnHovered ? <Bot size={20} /> : <PanelLeft size={20} />}
        </button>
      </div>

      {/* UPLOADED FILES */}
      {!collapsed && uploadedFiles.length > 0 && (
        <div className="px-4 pt-3 flex flex-col gap-1 overflow-y-auto max-h-60">
          <p className="text-xs text-zinc-500 px-1 mb-1 font-medium">
            Uploaded Files
          </p>
          {uploadedFiles.map((name, index) => (
            <div
              key={index}
              className="flex items-center gap-2 px-3 py-2 bg-zinc-900/50 rounded-lg"
            >
              <FileText size={14} className="text-green-400 shrink-0" />
              <span className="text-xs text-zinc-300 truncate">{name}</span>
            </div>
          ))}
        </div>
      )}

      {/* ACTION BUTTONS */}
      {!collapsed && (
        <div
          className={`
            flex-1 flex flex-col justify-end p-4 gap-3
            transition-opacity duration-100
            ${collapsed ? "opacity-0" : "opacity-100"}
          `}
        >
          {/* SELECTED FILE LIST */}
          {selectedFiles.length > 0 && (
            <div className="flex flex-col gap-1 mb-2 max-h-48 overflow-y-auto">
              <p className="text-xs text-zinc-500 px-1 mb-1">
                {selectedFiles.length} file(s) selected
              </p>
              {selectedFiles.map((file, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between px-3 py-2 bg-zinc-900 rounded-lg"
                >
                  <span className="text-xs text-zinc-300 truncate flex-1">
                    {file.name}
                  </span>
                  <button
                    onClick={() => removeFile(index)}
                    className="text-zinc-500 hover:text-red-400 transition ml-2 shrink-0"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}

          <button
            onClick={handleAddClick}
            className="
              relative flex items-center gap-2 px-4 py-3 rounded-xl
              transition text-white
              bg-zinc-800 hover:bg-zinc-700
              cursor-pointer overflow-hidden
            "
          >
            <Plus size={18} />
            <span className="text-sm font-medium">Add Files</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            multiple
            className="hidden"
            onChange={handleAddFiles}
          />

          <button
            disabled={!selectedFiles.length || uploading}
            onClick={handleUploadFiles}
            className={`
              flex items-center gap-2 px-4 py-3 rounded-xl
              transition text-white
              ${
                selectedFiles.length && !uploading
                  ? "bg-[#0169cc] hover:bg-[#0157aa] cursor-pointer"
                  : "bg-[#013b70] opacity-50 cursor-not-allowed"
              }
            `}
          >
            {uploading ? <Loader2 size={18} className="animate-spin" /> : <Upload size={18} />}
            <span className="text-sm font-medium">
              {uploading ? "Uploading..." : "Upload Files"}
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
