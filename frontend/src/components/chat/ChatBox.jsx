import { useState, useRef, useEffect } from "react";
import api from "../../services/api";
import ChatMessage from "./ChatMessage";
import { Send, Bot, User, Loader2 } from "lucide-react";

export default function ChatBox() {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    // Auto-scroll to bottom when new messages arrive
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const sendMessage = async () => {
        if (!input.trim() || loading) return;

        const userMessage = { role: "user", text: input };
        setMessages((prev) => [...prev, userMessage]);

        try {
            setLoading(true);
            const res = await api.post("/api/chat", {
                question: input,
            });

            const botMessage = {
                role: "bot",
                text: res.data.answer,
                timestamps: res.data.timestamps,
            };

            setMessages((prev) => [...prev, botMessage]);
        } catch (err) {
            console.error(err);
            // Add error message to chat
            const errorMessage = {
                role: "bot",
                text: "Sorry, I encountered an error. Please try again.",
                isError: true,
            };
            setMessages((prev) => [...prev, errorMessage]);
        } finally {
            setLoading(false);
            setInput("");
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    return (
        <div className="flex flex-col h-[600px] max-w-4xl mx-auto bg-gradient-to-b from-gray-50 to-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
            {/* Chat Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 text-white">
                <div className="flex items-center space-x-3">
                    <div className="p-2 bg-white/20 rounded-full">
                        <Bot size={24} />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold">Document Assistant</h2>
                        <p className="text-sm text-blue-100 opacity-90">Ask questions about your uploaded documents</p>
                    </div>
                </div>
                {messages.length > 0 && (
                    <div className="mt-2 text-sm text-blue-100">
                        {messages.length} message{messages.length !== 1 ? 's' : ''}
                    </div>
                )}
            </div>

            {/* Messages Container */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-gray-50/50 to-white">
                {messages.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-gray-400">
                        <div className="p-4 bg-blue-50 rounded-full mb-4">
                            <Bot size={48} className="text-blue-400" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-600">Welcome to Document Q&A</h3>
                        <p className="text-gray-500 text-center mt-2 max-w-md">
                            Start a conversation by asking questions about your uploaded documents.
                            I can help you analyze, summarize, and find specific information.
                        </p>
                        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="bg-white p-3 rounded-lg border border-gray-200 text-sm text-gray-600">
                                "What are the key points in the document?"
                            </div>
                            <div className="bg-white p-3 rounded-lg border border-gray-200 text-sm text-gray-600">
                                "Can you summarize the main findings?"
                            </div>
                        </div>
                    </div>
                ) : (
                    messages.map((msg, idx) => (
                        <ChatMessage key={idx} message={msg} />
                    ))
                )}
                {loading && (
                    <div className="flex items-center space-x-2 text-gray-500 p-4">
                        <div className="p-2 bg-blue-100 rounded-full">
                            <Bot size={20} className="text-blue-600" />
                        </div>
                        <div className="flex space-x-1">
                            <Loader2 className="animate-spin" size={20} />
                            <span>Thinking...</span>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="border-t border-gray-200 p-4 bg-white">
                <div className="flex gap-2 items-center">
                    <div className="flex-1 relative">
                        <input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={handleKeyPress}
                            className="w-full p-3 pl-4 pr-12 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-gray-50"
                            placeholder="Ask a question about your document..."
                            disabled={loading}
                        />
                        {input && (
                            <button
                                onClick={() => setInput("")}
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                                ✕
                            </button>
                        )}
                    </div>
                    <button
                        onClick={sendMessage}
                        disabled={!input.trim() || loading}
                        className={`
                            p-3 rounded-xl transition-all duration-200 flex items-center justify-center
                            ${!input.trim() || loading
                                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                                : "bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-lg transform hover:-translate-y-0.5"
                            }
                        `}
                    >
                        {loading ? (
                            <Loader2 className="animate-spin" size={20} />
                        ) : (
                            <Send size={20} />
                        )}
                    </button>
                </div>
                <div className="flex justify-between items-center mt-2 text-xs text-gray-500">
                    <div>
                        Press <kbd className="px-2 py-1 bg-gray-100 rounded border">Enter</kbd> to send •
                        <kbd className="px-2 py-1 bg-gray-100 rounded border mx-1">Shift</kbd> +
                        <kbd className="px-2 py-1 bg-gray-100 rounded border ml-1">Enter</kbd> for new line
                    </div>
                    <div className="text-gray-400">
                        {input.length}/500
                    </div>
                </div>
            </div>
        </div>
    );
}