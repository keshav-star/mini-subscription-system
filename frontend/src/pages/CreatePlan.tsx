import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import withAuth from "../components/withAuth";
import { subscriptionAPI } from "../api/api";
import { Button } from "../components/ui/button";

const CreatePlan = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [name, setName] = useState("");
  const [price, setPrice] = useState<number>(0);
  const [durationDays, setDurationDays] = useState<number>(30);

  const mutation = useMutation({
    mutationFn: (data: { name: string; price: number; durationDays: number }) =>
      subscriptionAPI.createSubscriptionPlan(
        data.name,
        data.price,
        data.durationDays
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["subscriptionPlans"] });
      navigate("/dashboard");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate({ name, price, durationDays });
  };

  return (
    <div className="min-h-screen bg-zinc-50/30 py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center mb-8">
          <Button
            variant={"default"}
            onClick={() => navigate("/dashboard")}
            className="transition-colors"
          >
            Go Back
          </Button>
          <div className="mx-auto">
            <h2 className="text-2xl font-semibold text-zinc-800">
              Create Subscription Plan
            </h2>
            <p className="mt-1 text-sm text-zinc-500">
              Add a new subscription plan for users to subscribe to.
            </p>
          </div>
        </div>

        <form
          className="bg-white p-8 rounded-xl shadow-sm ring-1 ring-black/5"
          onSubmit={handleSubmit}
        >
          <div className="space-y-6">
            <label className="block">
              <span className="block text-sm font-medium text-zinc-700 mb-1">
                Plan Name
              </span>
              <input
                className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-600/20 focus:border-zinc-400 transition-colors"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Pro Monthly"
                required
              />
            </label>

            <label className="block">
              <span className="block text-sm font-medium text-zinc-700 mb-1">
                Price (USD)
              </span>
              <input
                type="number"
                className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-600/20 focus:border-zinc-400 transition-colors"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                placeholder="29.99"
                required
                min={0}
                step="0.01"
              />
            </label>

            <label className="block">
              <span className="block text-sm font-medium text-zinc-700 mb-1">
                Duration (days)
              </span>
              <input
                type="number"
                className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-600/20 focus:border-zinc-400 transition-colors"
                value={durationDays}
                onChange={(e) => setDurationDays(Number(e.target.value))}
                placeholder="30"
                required
                min={1}
              />
              <span className="mt-1 text-xs text-zinc-500">
                Number of days the subscription will remain active
              </span>
            </label>

            <div className="pt-4">
              <button
                type="submit"
                disabled={mutation.isPending}
                className="w-full py-2.5 px-4 border border-transparent rounded-lg text-center font-medium text-white bg-zinc-900 hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-600/20 disabled:opacity-40 transition-colors duration-200"
              >
                {mutation.isPending ? "Creating..." : "Create Plan"}
              </button>
            </div>

            {mutation.error && (
              <div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm">
                Error creating plan. Please try again.
              </div>
            )}

            {mutation.data && (
              <div className="p-3 rounded-lg bg-emerald-50 text-emerald-600 text-sm">
                Plan created successfully. Redirecting...
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default withAuth(CreatePlan);
