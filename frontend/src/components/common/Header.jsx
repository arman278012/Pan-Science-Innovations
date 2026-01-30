import { Link, useLocation } from "react-router-dom";
import { MessageSquare, FileText, Upload, Home } from "lucide-react";

export default function Header() {
    const location = useLocation();

    const navItems = [
        { path: "/", label: "Upload", icon: <Upload size={18} /> },
        { path: "/chat", label: "Chat", icon: <MessageSquare size={18} /> },
        { path: "/summary", label: "Summary", icon: <FileText size={18} /> },
    ];

    return (
        <header className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white shadow-lg">
            <div className="container mx-auto px-4 py-3">
                <div className="flex flex-col sm:flex-row items-center justify-between">
                    <div className="flex items-center space-x-2 mb-3 sm:mb-0">
                        <div className="p-2 bg-blue-600 rounded-lg">
                            <Home size={22} />
                        </div>
                        <h1 className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-200 to-white">
                            AI Document Q&A
                        </h1>
                    </div>

                    <nav className="flex space-x-1 bg-blue-800/30 backdrop-blur-sm rounded-xl p-1">
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`
                  flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200
                  ${location.pathname === item.path
                                        ? "bg-blue-600 text-white shadow-md"
                                        : "text-blue-100 hover:bg-blue-700/50 hover:text-white"
                                    }
                `}
                            >
                                {item.icon}
                                <span className="font-medium">{item.label}</span>
                            </Link>
                        ))}
                    </nav>
                </div>
            </div>
        </header>
    );
}