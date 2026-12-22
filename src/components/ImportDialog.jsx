import { useRef, useState } from "react";
import { Download, FileUp, X } from "lucide-react";
import { parseImportedResume } from "../utils/importResume";

export default function ImportDialog({ dialogRef, resume, onImport }) {
  const fileRef = useRef(null);
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const handleFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setError("");
    try {
      const content = await file.text();
      setText(content);
    } catch {
      setError("Could not read this file. Try a .json, .txt, or .md file, or paste text below.");
    } finally {
      event.target.value = "";
    }
  };

  const handleApply = () => {
    setError("");
    try {
      const parsed = parseImportedResume(text);
      onImport(parsed);
      setText("");
      dialogRef.current?.close();
    } catch (err) {
      setError(err.message || "Could not parse the resume input.");
    }
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(resume, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const name = (resume.basics.fullName || "Resume").trim();
    link.href = url;
    link.download = `${name} by hirnado.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="import-dialog-title"
      className="m-auto w-[92%] max-w-lg rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xl backdrop:bg-black/40"
    >
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-zinc-100">
        <div>
          <h2 id="import-dialog-title" className="text-sm font-bold text-[#0F102B]">
            Import & Edit Resume
          </h2>
          <p className="text-[11px] text-zinc-500">
            Upload a `.json` / `.txt` / `.md` resume or paste text copied from any PDF.
          </p>
        </div>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close import dialog"
          className="p-1.5 rounded-lg text-zinc-500 hover:bg-zinc-100 cursor-pointer"
        >
          <X size={15} aria-hidden="true" />
        </button>
      </div>

      <div className="mt-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-semibold text-zinc-800 hover:bg-zinc-100 cursor-pointer"
          >
            <FileUp size={14} aria-hidden="true" />
            <span>Choose File (.json / .txt / .md)</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadJson}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 cursor-pointer"
          >
            <Download size={13} aria-hidden="true" />
            <span>Save Current JSON</span>
          </button>
          <input
            ref={fileRef}
            type="file"
            accept=".json,.txt,.md,application/json,text/plain"
            onChange={handleFile}
            className="hidden"
          />
        </div>

        <div>
          <label htmlFor="import-paste" className="block text-[11px] font-semibold text-zinc-700 mb-1">
            Paste Resume Text or JSON
          </label>
          <textarea
            id="import-paste"
            rows={8}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste copied PDF text or JSON here..."
            className="w-full rounded-xl border border-zinc-200 p-2.5 text-xs text-zinc-900 focus:border-[#4639C9] focus:outline-none"
          />
        </div>

        {error && (
          <p role="alert" className="text-xs text-red-600">
            {error}
          </p>
        )}

        <div className="flex items-center justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="rounded-xl border border-zinc-200 px-3.5 py-2 text-xs font-semibold text-zinc-700 hover:bg-zinc-100 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleApply}
            className="rounded-xl bg-[#4639C9] px-4 py-2 text-xs font-bold text-white hover:bg-[#3a2eb0] cursor-pointer"
          >
            Import & Edit
          </button>
        </div>
      </div>
    </dialog>
  );
}
