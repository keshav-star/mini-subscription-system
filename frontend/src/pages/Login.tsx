import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { authAPI } from "../api/api";
import { Button } from "../components/ui/button";
import { setToken, setUserId, isAuthenticated } from "../lib/auth";

export function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("demo@example.com");
  const [password, setPassword] = useState("demo123");

  useEffect(() => {
    if (isAuthenticated()) {
      navigate("/dashboard");
    }
  }, [navigate]);

  const loginMutation = useMutation({
    mutationFn: () => authAPI.login(email, password),
    onSuccess: (data) => {
      setToken(data.token);
      setUserId(data.userId);
      toast.success("Successfully logged in");
      navigate("/dashboard");
    },
    onError: (error) => {
      toast.error(error instanceof Error ? error.message : "Failed to login");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginMutation.mutate();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-200">
      <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-xl shadow-lg ring-1 ring-black/5">
        <div>
          <h1 className="text-center text-2xl font-semibold text-zinc-900">
            Mini Subscription System
          </h1>
          <h2 className="mt-6 text-center text-xl font-semibold text-zinc-800">
            Sign in to your account
          </h2>
          {/* <p className="mt-2 text-center text-sm text-zinc-500">
            Use demo credentials to sign in
          </p> */}
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-zinc-700 mb-1"
              >
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="appearance-none block w-full px-3 py-2 border border-zinc-200 rounded-lg text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-600/20 focus:border-zinc-400 transition-colors sm:text-sm"
                placeholder="demo@example.com"
              />
            </div>
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-zinc-700 mb-1"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="appearance-none block w-full px-3 py-2 border border-zinc-200 rounded-lg text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-600/20 focus:border-zinc-400 transition-colors sm:text-sm"
                placeholder="demo123"
              />
            </div>
          </div>

          <div>
            <Button
              type="submit"
              disabled={loginMutation.isPending}
              className="w-full cursor-pointer"
            >
              {loginMutation.isPending ? "Signing in..." : "Sign in"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
