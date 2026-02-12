import { Outlet, useNavigate, useLocation } from 'react-router';
import { Home, FileText, Bell, User, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { ChatModal } from './ChatModal';

export function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [showChat, setShowChat] = useState(false);

  const isActive = (path: string) => {
    if (path === '/app') {
      return location.pathname === '/app';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-20">
      <Outlet />

      {/* Floating Chat Button */}
      <button
        onClick={() => setShowChat(true)}
        className="fixed bottom-24 right-4 bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-shadow z-40"
      >
        <MessageCircle className="size-6" />
      </button>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#E2E8F0] z-50">
        <div className="max-w-2xl mx-auto px-4 py-3 flex justify-around">
          <button
            onClick={() => navigate('/app')}
            className={`flex flex-col items-center gap-1 transition-colors ${
              isActive('/app') ? 'text-[#2563EB]' : 'text-[#64748B]'
            }`}
          >
            <Home className="size-6" />
            <span className="caption">Home</span>
          </button>

          <button
            onClick={() => navigate('/app/amendments')}
            className={`flex flex-col items-center gap-1 transition-colors ${
              isActive('/app/amendments') ? 'text-[#2563EB]' : 'text-[#64748B]'
            }`}
          >
            <FileText className="size-6" />
            <span className="caption">Amendments</span>
          </button>

          <button
            onClick={() => navigate('/app/updates')}
            className={`flex flex-col items-center gap-1 transition-colors ${
              isActive('/app/updates') ? 'text-[#2563EB]' : 'text-[#64748B]'
            }`}
          >
            <Bell className="size-6" />
            <span className="caption">Updates</span>
          </button>

          <button
            onClick={() => navigate('/app/profile')}
            className={`flex flex-col items-center gap-1 transition-colors ${
              isActive('/app/profile') ? 'text-[#2563EB]' : 'text-[#64748B]'
            }`}
          >
            <User className="size-6" />
            <span className="caption">Profile</span>
          </button>
        </div>
      </nav>

      {/* Chat Modal */}
      {showChat && <ChatModal onClose={() => setShowChat(false)} />}
    </div>
  );
}
