import { ArrowUpTrayIcon, CheckCircleIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import { useDropzone } from "react-dropzone";

export default function UploadDrop({ onComplete }) {
  const [status, setStatus] = useState("idle");
  const [file, setFile] = useState(null);
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      "application/pdf": [],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
        [],
    },
    maxFiles: 1,
    onDrop: (acceptedFiles) => {
      const selectedFile = acceptedFiles[0];
      if (!selectedFile) return;

      setFile(selectedFile);
      setStatus("uploading");
      setTimeout(() => {
        setStatus("success");
        onComplete?.();
      }, 2000);
    },
  });
  return (
    <div
      {...getRootProps()}
      className={`rounded-2xl border-2 border-dashed p-12 text-center cursor-pointer transition ${
        isDragActive
          ? "border-teal-400 bg-teal-50"
          : "border-slate-200 bg-white"
      }`}
    >
      <input {...getInputProps()} />
      {status === "idle" && (
        <>
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100">
            <ArrowUpTrayIcon className="h-6 w-6 text-slate-600" />
          </div>
          <h3 className="text-base font-semibold">Drop your resume here</h3>
          <p className="mt-2 text-sm text-slate-500">
            or click to browse PDF,DOCX supported
          </p>
          <button
            className="mt-6 inline-flex items-center rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium shadow-sm hover:bg-slate-50"
            type="button"
          >
            Browse Files
          </button>
        </>
      )}
      {/* upload */}
      {status === "uploading" && (
        <>
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-2 border-slate-300 border-t-teal-500"></div>
          <h3 className="text-base font-semibold">Analyzing resume...</h3>
          <p className="mt-2 text-sm text-slate-500">
            This usually takes a few seconds
          </p>
        </>
      )}
      {/* success */}
      {status === "success" && (
        <>
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100">
            <CheckCircleIcon className="h-6 w-6 text-green-600" />
          </div>
          <h3 className="text-base font-semibold">
            Resume uploaded successfully
          </h3>
          <p className="mt-2 text-sm text-slate-500">{file?.name}</p>

          <button
            onClick={() => {
              setStatus("idle");
              setFile(null);
            }}
            className="mt-6 text-sm text-slate-500 hover:text-slate-700 underline"
          >
            Upload another resume
          </button>
        </>
      )}
    </div>
  );
}
