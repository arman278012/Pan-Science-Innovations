import Header from "../components/common/Header";
import ChatBox from "../components/chat/ChatBox";
import MediaPlayer from "../components/media/MediaPlayer";

export default function ChatPage() {
  return (
    <>
      <Header />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6">
        <ChatBox />
        <MediaPlayer />
      </div>
    </>
  );
}