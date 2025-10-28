import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { clearAuth } from "../lib/auth";

export function Navbar({ userEmail }: { userEmail?: string }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    clearAuth();
    navigate("/login");
  };

  return (
    <nav className="border-b border-zinc-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 justify-between items-center">
          <div className="flex items-center">
            <span className="text-xl font-semibold text-zinc-900">
              Subscription System
            </span>
          </div>

          <div className="flex items-center gap-4">
            {userEmail && (
              <span className="text-sm text-zinc-500">{userEmail}</span>
            )}
            <Button
              variant="outline"
              onClick={handleLogout}
              className="text-sm"
            >
              Logout
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
