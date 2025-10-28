import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { subscriptionAPI } from "../api/api";
import withAuth from "../components/withAuth";
import { useNavigate } from "react-router-dom";
import { Navbar } from "../components/navbar";
import { Button } from "../components/ui/button";
import CheckoutDialog from "../components/checkout/CheckoutDialog";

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

  const [selectedPlan, setSelectedPlan] = useState<any | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [processingPlanId, setProcessingPlanId] = useState<string | null>(null);

  const openCheckout = (plan: any) => {
    setSelectedPlan(plan);
    setDialogOpen(true);
  };

  const handleCheckoutConfirm = async (_paymentData: any) => {
    if (!selectedPlan) return;
    setProcessingPlanId(selectedPlan._id);
    try {
      await subscribeMutation.mutateAsync(selectedPlan._id);
      toast.success("Subscription successful");
      queryClient.invalidateQueries({ queryKey: ["userSubscription", userId] });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Subscription failed");
    } finally {
      setProcessingPlanId(null);
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-zinc-50/30 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h2 className="text-2xl font-semibold text-zinc-800 sm:text-3xl">
                Subscription Dashboard
              </h2>
              <p className="mt-2 text-base text-zinc-500">
                Choose a subscription plan that works for you
              </p>
            </div>
            <div className="ml-4">
              <button
                onClick={() => navigate("/create-plan")}
                className="inline-flex items-center px-4 py-2 border border-zinc-200 text-sm font-medium rounded-lg shadow-sm text-zinc-700 bg-white hover:bg-zinc-50 hover:border-zinc-300 transition-colors duration-200"
              >
                Create Plan
              </button>
            </div>
          </div>

          {subscription && (
            <div className="mt-10 p-6 bg-white rounded-xl shadow-sm ring-1 ring-black/5">
              <h3 className="text-lg font-medium text-zinc-800">
                Current Subscription
              </h3>
              <div className="mt-4 space-y-2">
                <p className="text-zinc-600">
                  <span className="text-zinc-500">Plan:</span>{" "}
                  {subscription.planId.name}
                </p>
                <p className="text-zinc-600">
                  <span className="text-zinc-500">Status:</span>{" "}
                  <span
                    className={
                      subscription.isActive
                        ? "text-emerald-600"
                        : "text-red-600"
                    }
                  >
                    {subscription.isActive ? "Active" : "Expired"}
                  </span>
                </p>
                <p className="text-zinc-600">
                  <span className="text-zinc-500">Expires:</span>{" "}
                  {new Date(subscription.expiryDate).toLocaleDateString()}
                </p>
              </div>
            </div>
          )}

          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            {plans?.map((plan) => (
              <div
                key={plan._id}
                className="bg-white overflow-hidden rounded-xl shadow-sm ring-1 ring-black/5 hover:shadow-md transition-shadow duration-200"
              >
                <div className="px-6 py-8">
                  <h3 className="text-lg font-semibold text-zinc-800">
                    {plan.name}
                  </h3>
                  <div className="mt-4 flex items-baseline">
                    <span className="text-4xl font-semibold text-zinc-900">
                      ${plan.price}
                    </span>
                    <span className="ml-2 text-sm text-zinc-500">
                      per {plan.durationDays} days
                    </span>
                  </div>
                  <Button
                    onClick={() => openCheckout(plan)}
                    disabled={
                      subscription?.planId.name === plan.name ||
                      (processingPlanId !== null &&
                        processingPlanId !== plan._id)
                    }
                    className="mt-8 block w-full"
                  >
                    {subscription?.planId.name === plan.name
                      ? "Subscribed"
                      : processingPlanId === plan._id
                      ? "Processing..."
                      : "Subscribe"}
                  </Button>
                </div>
              </div>
            ))}
          </div>
          <CheckoutDialog
            open={dialogOpen}
            plan={selectedPlan}
            onClose={() => setDialogOpen(false)}
            onConfirm={handleCheckoutConfirm}
          />
        </div>
      </div>
    </>
  );
};

export default withAuth(Dashboard);
