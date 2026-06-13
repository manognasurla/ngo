import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, CreditCard, Building, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const paymentMethods = [
  { value: "credit-card", label: "Credit Card", icon: CreditCard },
  { value: "bank-transfer", label: "Bank Transfer", icon: Building },
  { value: "paypal", label: "PayPal", icon: Wallet },
];

export default function DonatePage() {
  const { toast } = useToast();
  const [searchParams] = useSearchParams();

  const [amount, setAmount] = useState("");
  const [donorName, setDonorName] = useState("");
  const [ngoId, setNgoId] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [ngos, setNgos] = useState([]);
  const [success, setSuccess] = useState(false);

  const quickAmounts = [100, 500, 1000, 5000];

  // Auto select NGO
  useEffect(() => {
    const idFromURL = searchParams.get("ngoId");
    if (idFromURL) setNgoId(idFromURL);
  }, [searchParams]);

  // Fetch NGOs
  useEffect(() => {
    fetch("http://localhost:5000/api/ngos")
      .then(res => res.json())
      .then(data => setNgos(data))
      .catch(err => console.log(err));
  }, []);

  // 🔥 SUBMIT (NO REDIRECT AT ALL)
  const handleSubmit = async (e) => {
    e.preventDefault(); // prevents reload

    if (!donorName || !amount || !ngoId || !paymentMethod) {
      toast({ title: "Please fill all fields", variant: "destructive" });
      return;
    }

    try {
      await fetch("http://localhost:5000/api/donations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: donorName,
          amount: Number(amount),
          ngoId: ngoId,
          message: `Payment: ${paymentMethod}`,
        }),
      });

      // ✅ ONLY SUCCESS STATE
      setSuccess(true);

    } catch (error) {
      console.error(error);
      toast({
        title: "Error saving donation",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-16">

      {/* Header */}
      <section className="bg-hero-gradient py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl font-display font-bold text-primary-foreground mb-4">
              Make a Donation
            </h1>
            <p className="text-primary-foreground/80">
              Your generosity creates lasting change
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-xl">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <Card className="shadow-lg border bg-card">

              <CardHeader>
                <CardTitle className="font-display flex items-center gap-2 text-card-foreground">
                  <Heart className="h-5 w-5 text-primary" /> Donation Form
                </CardTitle>
              </CardHeader>

              <CardContent>

                {/* ✅ SUCCESS SCREEN */}
                {success ? (
                  <div className="text-center py-10">
                    <h2 className="text-2xl font-bold text-green-600 mb-3">
                      Donation Successful 🎉
                    </h2>

                    <p className="text-muted-foreground mb-5">
                      Thank you {donorName} for donating ₹{amount}
                    </p>

                    <Button
                      onClick={() => {
                        setSuccess(false);
                        setDonorName("");
                        setAmount("");
                        setNgoId("");
                        setPaymentMethod("");
                      }}
                    >
                      Donate Again
                    </Button>
                  </div>

                ) : (

                <form onSubmit={handleSubmit} className="space-y-5">

                  {/* Name */}
                  <div>
                    <Label>Your Name</Label>
                    <Input
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                    />
                  </div>

                  {/* NGO Select */}
                  <div>
                    <Label>Select NGO</Label>
                    <Select value={ngoId} onValueChange={setNgoId}>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose NGO" />
                      </SelectTrigger>
                      <SelectContent>
                        {ngos.map((n) => (
                          <SelectItem key={n._id} value={n._id}>
                            {n.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Amount */}
                  <div>
                    <Label>Amount</Label>
                    <Input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                    />

                    <div className="flex gap-2 mt-2 flex-wrap">
                      {quickAmounts.map((amt) => (
                        <button
                          key={amt}
                          type="button"
                          onClick={() => setAmount(amt.toString())}
                          className={`px-3 py-1 text-sm border rounded-md ${
                            Number(amount) === amt
                              ? "bg-primary text-white"
                              : "hover:bg-primary hover:text-white"
                          }`}
                        >
                          ₹{amt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Payment */}
                  <div>
                    <Label>Payment Method</Label>
                    <div className="grid grid-cols-3 gap-2">
                      {paymentMethods.map((pm) => {
                        const Icon = pm.icon;
                        return (
                          <button
                            type="button"
                            key={pm.value}
                            onClick={() => setPaymentMethod(pm.value)}
                            className={`p-3 border rounded-md flex flex-col items-center gap-1 ${
                              paymentMethod === pm.value
                                ? "bg-primary text-white"
                                : "bg-muted"
                            }`}
                          >
                            <Icon className="h-4 w-4" />
                            <span className="text-xs">{pm.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <Button type="submit" className="w-full">
                    Donate Now
                  </Button>

                </form>

                )}

              </CardContent>

            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}