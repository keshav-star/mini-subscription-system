import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { subscriptionAPI } from "../api/api";
import withAuth from "../components/withAuth";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const queryClient = useQueryClient();
  const userId = localStorage.getItem("userId") || "";
  const navigate = useNavigate();

  const { data: plans } = useQuery({
    queryKey: ["subscriptionPlans"],
    queryFn: subscriptionAPI.getSubscriptionPlans,
  });

  const { data: subscription } = useQuery({
    queryKey: ["userSubscription", userId],
    queryFn: () => subscriptionAPI.getUserSubscription(userId),
    enabled: !!userId,
  });

  const subscribeMutation = useMutation({
    mutationFn: (planId: string) =>
      subscriptionAPI.subscribeUser(userId, planId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["userSubscription", userId] });
    },
  });

  const handleSubscribe = (planId: string) => {
    subscribeMutation.mutate(planId);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="text-center flex-1">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Subscription Dashboard
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Choose a subscription plan that works for you
            </p>
          </div>
          <div className="ml-4">
            <button
              onClick={() => navigate("/create-plan")}
              className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700"
            >
              Create Plan
            </button>
          </div>
        </div>

        {subscription && (
          <div className="mt-8 p-4 bg-white rounded-lg shadow">
            <h3 className="text-lg font-medium text-gray-900">
              Current Subscription
            </h3>
            <div className="mt-2">
              <p>Plan: {subscription.planId.name}</p>
              <p>Status: {subscription.isActive ? "Active" : "Expired"}</p>
              <p>
                Expires:{" "}
                {new Date(subscription.expiryDate).toLocaleDateString()}
              </p>
            </div>
          </div>
        )}

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {plans?.map((plan) => (
            <div
              key={plan._id}
              className="bg-white overflow-hidden shadow rounded-lg divide-y divide-gray-200"
            >
              <div className="px-4 py-5 sm:p-6">
                <h3 className="text-lg font-medium text-gray-900">
                  {plan.name}
                </h3>
                <div className="mt-4">
                  <span className="text-4xl font-extrabold text-gray-900">
                    ${plan.price}
                  </span>
                  <span className="text-base font-medium text-gray-500">
                    /{plan.durationDays} days
                  </span>
                </div>
                <button
                  onClick={() => handleSubscribe(plan._id)}
                  disabled={subscribeMutation.isPending}
                  className="mt-8 block w-full bg-indigo-600 py-2 px-4 border border-transparent rounded-md text-center font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
                >
                  {subscribeMutation.isPending ? "Processing..." : "Subscribe"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default withAuth(Dashboard);
