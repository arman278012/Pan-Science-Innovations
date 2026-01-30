import { useState, useRef } from "react";
import api from "../../services/api";
import { Upload, File, Loader2, CheckCircle, AlertCircle } from "lucide-react";

export default function FileUploader() {
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState(null); // 'success' or 'error'
    const fileInputRef = useRef(null);

    const handleFileSelect = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            setFile(selectedFile);
            setStatus(null);
        }
    };

    const handleUpload = async () => {
        if (!file) return;

        const formData = new FormData();
        formData.append("file", file);

        try {
            setLoading(true);
            setStatus(null);
            const res = await api.post("/api/upload", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            setStatus("success");
            setFile(null);
            if (fileInputRef.current) {
                fileInputRef.current.value = "";
            }
        } catch (err) {
            setStatus("error");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        const droppedFile = e.dataTransfer.files[0];
        if (droppedFile) {
            setFile(droppedFile);
            setStatus(null);
        }
    };

    const handleDragOver = (e) => {
        e.preventDefault();
    };

    return (
        <div className="max-w-md mx-auto">
            {/* Upload Area */}
            <div
                className={`
                    border-2 border-dashed rounded-xl p-8 text-center cursor-pointer
                    transition-all duration-200
                    ${file
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-300 hover:border-blue-400 hover:bg-gray-50"
                    }
                    ${loading ? "opacity-50 pointer-events-none" : ""}
                `}
                onClick={() => !loading && fileInputRef.current?.click()}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
            >
                <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,audio/*,video/*"
                    onChange={handleFileSelect}
                    className="hidden"
                    disabled={loading}
                />

                <div className="flex flex-col items-center space-y-4">
                    <div className="p-4 rounded-full bg-blue-100">
                        {file ? (
                            <File className="w-8 h-8 text-blue-600" />
                        ) : (
                            <Upload className="w-8 h-8 text-gray-400" />
                        )}
                    </div>

                    {file ? (
                        <div className="text-center">
                            <p className="font-medium text-gray-800">{file.name}</p>
                            <p className="text-sm text-gray-500 mt-1">
                                {(file.size / (1024 * 1024)).toFixed(2)} MB
                            </p>
                        </div>
                    ) : (
                        <div className="text-center">
                            <p className="font-medium text-gray-800">Drop your file here</p>
                            <p className="text-sm text-gray-500 mt-1">or click to browse</p>
                            <p className="text-xs text-gray-400 mt-2">Supports PDF, Audio, Video</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Status Messages */}
            {status === "success" && (
                <div className="flex items-center gap-2 mt-4 p-3 bg-green-50 text-green-700 rounded-lg">
                    <CheckCircle className="w-5 h-5" />
                    <span className="text-sm">File uploaded successfully</span>
                </div>
            )}

            {status === "error" && (
                <div className="flex items-center gap-2 mt-4 p-3 bg-red-50 text-red-700 rounded-lg">
                    <AlertCircle className="w-5 h-5" />
                    <span className="text-sm">Upload failed. Please try again.</span>
                </div>
            )}

            {/* Upload Button */}
            <button
                onClick={handleUpload}
                disabled={!file || loading}
                className={`
                    w-full mt-6 px-6 py-3 rounded-lg font-medium
                    transition-all duration-200 flex items-center justify-center gap-2
                    ${!file || loading
                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                        : "bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-md"
                    }
                `}
            >
                {loading ? (
                    <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Uploading...
                    </>
                ) : (
                    <>
                        <Upload className="w-5 h-5" />
                        Upload Document
                    </>
                )}
            </button>
        </div>
    );
}