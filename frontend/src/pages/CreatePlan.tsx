import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import withAuth from "../components/withAuth";
import { subscriptionAPI } from "../api/api";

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
    <div className="min-h-screen bg-gray-100 py-6">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-2xl font-extrabold text-gray-900">
            Create Subscription Plan
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Add a new subscription plan for users to subscribe to.
          </p>
        </div>

        <form
          className="mt-8 bg-white p-6 rounded shadow"
          onSubmit={handleSubmit}
        >
          <div className="grid grid-cols-1 gap-4">
            <label className="block">
              <span className="text-sm font-medium text-gray-700">Name</span>
              <input
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-gray-700">
                Price (USD)
              </span>
              <input
                type="number"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                required
                min={0}
                step="0.01"
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-gray-700">
                Duration (days)
              </span>
              <input
                type="number"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
                value={durationDays}
                onChange={(e) => setDurationDays(Number(e.target.value))}
                required
                min={1}
              />
            </label>

            <div>
              <button
                type="submit"
                disabled={mutation.isPending}
                className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50"
              >
                {mutation.isPending ? "Creating..." : "Create Plan"}
              </button>
            </div>

            {mutation.error && (
              <div className="text-red-600">
                Error creating plan. Check console/network for details.
              </div>
            )}

            {mutation.data && (
              <div className="text-green-600">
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
