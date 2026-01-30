export default function ChatMessage({ message }) {
    return (
        <div
            className={`p-3 rounded ${message.role === "user"
                    ? "bg-blue-100"
                    : "bg-gray-100"
                }`}
        >
            <p>{message.text}</p>

            {message.timestamps && message.timestamps.length > 0 && (
                <div className="text-sm text-blue-600 mt-2">
                    {message.timestamps.map((t, i) => (
                        <div key={i}>
                            ⏱ {t.start}s – {t.end}s
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}