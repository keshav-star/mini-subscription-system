import { Button } from "./ui/button";
import { cn } from "../lib/utils";
import type { SubscriptionPlan, UserSubscription } from "../api/api";

interface SubscriptionCardProps {
  plan: SubscriptionPlan;
  currentSubscription?: UserSubscription;
  onSubscribe: (planId: string) => void;
  isLoading?: boolean;
}

export function SubscriptionCard({
  plan,
  currentSubscription,
  onSubscribe,
  isLoading,
}: SubscriptionCardProps) {
  const isCurrentPlan = currentSubscription?.planId._id === plan._id;
  const isActive = isCurrentPlan && currentSubscription.isActive;

  return (
    <div
      className={cn(
        "bg-white overflow-hidden rounded-xl shadow-sm ring-1 ring-black/5 hover:shadow-md transition-shadow duration-200",
        isActive && "ring-2 ring-emerald-500"
      )}
    >
      <div className="px-6 py-8">
        <div className="flex justify-between items-start">
          <h3 className="text-lg font-semibold text-zinc-800">{plan.name}</h3>
          {isActive && (
            <span className="inline-flex items-center rounded-full bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
              Active
            </span>
          )}
        </div>
        <div className="mt-4 flex items-baseline">
          <span className="text-4xl font-semibold text-zinc-900">
            ${plan.price}
          </span>
          <span className="ml-2 text-sm text-zinc-500">
            per {plan.durationDays} days
          </span>
        </div>
        <Button
          onClick={() => onSubscribe(plan._id)}
          disabled={isLoading || isActive}
          className="mt-8 w-full"
        >
          {isLoading
            ? "Processing..."
            : isActive
            ? "Current Plan"
            : "Subscribe"}
        </Button>
        {isCurrentPlan && !isActive && (
          <p className="mt-2 text-xs text-red-600">
            Expired on{" "}
            {new Date(currentSubscription.expiryDate).toLocaleDateString()}
          </p>
        )}
      </div>
    </div>
  );
}
