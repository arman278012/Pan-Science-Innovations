import { useRef } from "react";

export default function MediaPlayer() {
    const videoRef = useRef();

    const playAt = (time) => {
        videoRef.current.currentTime = time;
        videoRef.current.play();
    };

    return (
        <div className="border p-4 rounded">
            <h3 className="font-bold mb-2">Media Player</h3>

            <video
                ref={videoRef}
                controls
                className="w-full mb-4"
                src=""
            />

            <button
                onClick={() => playAt(60)}
                className="bg-purple-600 text-white px-4 py-2 rounded"
            >
                ▶ Play at 60s
            </button>
        </div>
    );
}