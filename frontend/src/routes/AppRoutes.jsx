import { BrowserRouter, Routes, Route } from "react-router-dom";
import UploadPage from "../pages/UploadPage";
import SummaryPage from "../pages/SummaryPage";
import ChatPage from "../pages/ChatPage";

export default function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<UploadPage />} />
                <Route path="/chat" element={<ChatPage />} />
                <Route path="/summary" element={<SummaryPage />} />
            </Routes>
        </BrowserRouter>
    );
}