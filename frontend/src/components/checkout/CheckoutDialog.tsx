import { useState, useEffect } from "react";
import { Button } from "../ui/button";
import { toast } from "sonner";

interface CheckoutDialogProps {
  open: boolean;
  plan?: {
    _id: string;
    name: string;
    price: number;
    durationDays?: number;
  } | null;
  onClose: () => void;
  onConfirm: (paymentData: {
    name: string;
    cardNumber: string;
    expiry: string;
    cvc: string;
    email: string;
  }) => Promise<void> | void;
}

export const CheckoutDialog = ({
  open,
  plan,
  onClose,
  onConfirm,
}: CheckoutDialogProps) => {
  const [name, setName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Prefill with plausible demo values or values from localStorage if available
    const storedEmail = localStorage.getItem("userEmail") || "demo@example.com";
    const storedName = localStorage.getItem("userName") || "Demo User";
    setName(storedName);
    setEmail(storedEmail);
    setCardNumber("4242 4242 4242 4242");
    setExpiry("12/34");
    setCvc("123");
  }, [open]);

  if (!open || !plan) return null;

  const handleConfirm = async () => {
    setLoading(true);
    try {
      await onConfirm({ name, cardNumber, expiry, cvc, email });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Checkout failed");
      setLoading(false);
      return;
    }
    setLoading(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="fixed inset-0 bg-black/40"
        onClick={onClose}
        aria-hidden
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-title"
        className="relative bg-white rounded-xl shadow-lg w-full max-w-md mx-4 p-6 ring-1 ring-black/5"
      >
        <h3 id="checkout-title" className="text-lg font-semibold text-zinc-800">
          Checkout — {plan.name}
        </h3>
        <p className="mt-1 text-sm text-zinc-500">
          You're about to subscribe for ${plan.price} (
          {plan.durationDays ? `${plan.durationDays} days` : "plan"}).
        </p>

        <div className="mt-4 space-y-3">
          <div>
            <label className="block text-sm text-zinc-700 mb-1">
              Name on card
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border border-zinc-200 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm text-zinc-700 mb-1">
              Card number
            </label>
            <input
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
              className="w-full px-3 py-2 border border-zinc-200 rounded-lg"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-sm text-zinc-700 mb-1">Expiry</label>
              <input
                value={expiry}
                onChange={(e) => setExpiry(e.target.value)}
                className="w-full px-3 py-2 border border-zinc-200 rounded-lg"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-sm text-zinc-700 mb-1">CVC</label>
              <input
                value={cvc}
                onChange={(e) => setCvc(e.target.value)}
                className="w-full px-3 py-2 border border-zinc-200 rounded-lg"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-zinc-700 mb-1">Email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border border-zinc-200 rounded-lg"
            />
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <Button variant="ghost" onClick={onClose} className="px-4">
            Cancel
          </Button>
          <Button onClick={handleConfirm} disabled={loading} className="px-4">
            {loading ? "Processing..." : `Pay $${plan.price}`}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutDialog;
