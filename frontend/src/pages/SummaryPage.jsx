import { useEffect, useState } from "react";
import Header from "../components/common/Header";
import api from "../services/api";
import {
  FileText,
  Loader2,
  ClipboardCopy,
  Check,
  Sparkles,
  Calendar,
  Clock,
  Download
} from "lucide-react";

export default function SummaryPage() {
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [metadata, setMetadata] = useState(null);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        setLoading(true);
        const res = await api.get("/api/summary");
        setSummary(res.data.summary);

        // If your API provides metadata, you can extract it here
        // Example: setMetadata(res.data.metadata);
        setMetadata({
          wordCount: res.data.summary.split(" ").length,
          estimatedReadTime: Math.ceil(res.data.summary.split(" ").length / 200),
          generatedAt: new Date().toLocaleDateString(),
        });
      } catch (error) {
        console.error("Error fetching summary:", error);
        setSummary("Unable to generate summary. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchSummary();
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([summary], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "document-summary.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Header />

      <div className="p-4 md:p-8 max-w-6xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-2">
            <div className="p-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg">
              <FileText className="text-white" size={24} />
            </div>
            <h1 className="text-3xl font-bold text-gray-800">Document Summary</h1>
            <Sparkles className="text-yellow-500" size={24} />
          </div>
          <p className="text-gray-600">
            AI-generated summary of your uploaded documents for quick review
          </p>
        </div>

        {/* Summary Container */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
          {/* Summary Header */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 md:p-6 border-b border-gray-200">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                  <FileText size={20} className="text-blue-600" />
                  Executive Summary
                </h2>
                <p className="text-gray-600 text-sm mt-1">
                  Key insights extracted from your documents
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-gray-700"
                >
                  {copied ? (
                    <Check size={18} className="text-green-600" />
                  ) : (
                    <ClipboardCopy size={18} />
                  )}
                  {copied ? "Copied!" : "Copy"}
                </button>
                <button
                  onClick={handleDownload}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Download size={18} />
                  Download
                </button>
              </div>
            </div>

            {/* Metadata */}
            {metadata && (
              <div className="flex flex-wrap gap-4 mt-4 pt-4 border-t border-gray-200">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <div className="p-1.5 bg-blue-100 rounded">
                    <FileText size={14} className="text-blue-600" />
                  </div>
                  <span>{metadata.wordCount} words</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <div className="p-1.5 bg-green-100 rounded">
                    <Clock size={14} className="text-green-600" />
                  </div>
                  <span>{metadata.estimatedReadTime} min read</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <div className="p-1.5 bg-purple-100 rounded">
                    <Calendar size={14} className="text-purple-600" />
                  </div>
                  <span>Generated {metadata.generatedAt}</span>
                </div>
              </div>
            )}
          </div>

          {/* Summary Content */}
          <div className="p-4 md:p-8">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-16">
                <Loader2 className="animate-spin text-blue-600 mb-4" size={48} />
                <p className="text-gray-600 text-lg">Generating AI summary...</p>
                <p className="text-gray-500 text-sm mt-2">
                  Analyzing your documents for key insights
                </p>
              </div>
            ) : (
              <div className="prose prose-lg max-w-none">
                <div className="bg-gradient-to-br from-blue-50/50 to-indigo-50/50 p-6 md:p-8 rounded-xl border border-blue-100">
                  <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                    {summary}
                  </p>
                </div>

              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}