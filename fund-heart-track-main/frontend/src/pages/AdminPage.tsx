import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LayoutDashboard, Building2, DollarSign, Receipt, Plus, Pencil, Trash2, X, Heart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import {
  mockNGOs, mockDonations, mockExpenses, EXPENSE_CATEGORIES,
  type NGO, type Donation, type Expense,
} from "@/data/mockData";
import { useToast } from "@/hooks/use-toast";

const tabs = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "ngos", label: "NGOs", icon: Building2 },
  { id: "donations", label: "Donations", icon: DollarSign },
  { id: "expenses", label: "Expenses", icon: Receipt },
];

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const { toast } = useToast();

  // ✅ REAL DATA
  const [ngos, setNgos] = useState<NGO[]>([]);
  const [donations, setDonations] = useState<Donation[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);

  // ✅ FETCH FROM BACKEND
  useEffect(() => {
    fetch("http://localhost:5000/api/ngos")
      .then(res => res.json())
      .then(data => setNgos(data));

    fetch("http://localhost:5000/api/donations")
      .then(res => res.json())
      .then(data => setDonations(data));
  }, []);

  // ✅ HANDLE OLD + NEW NGO ID
  const getNgoId = (d: any) => {
    let id = d.ngoId;
    if (!id && d.message) {
      const match = d.message.match(/NGO:\s*([a-zA-Z0-9]+)/);
      if (match) id = match[1];
    }
    return id;
  };

  // ================= FORMS =================
  const [ngoModal, setNgoModal] = useState(false);
  const [donationModal, setDonationModal] = useState(false);
  const [expenseModal, setExpenseModal] = useState(false);
  const [editingNgo, setEditingNgo] = useState<NGO | null>(null);
  const [editingDonation, setEditingDonation] = useState<Donation | null>(null);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);

  const [ngoForm, setNgoForm] = useState({
    name: "", mission: "", location: "", contact: "", registrationId: "", logo: "🏢"
  });

  const openNgoModal = (ngo?: NGO) => {
    if (ngo) {
      setEditingNgo(ngo);
      setNgoForm({ ...ngo });
    } else {
      setEditingNgo(null);
      setNgoForm({ name: "", mission: "", location: "", contact: "", registrationId: "", logo: "🏢" });
    }
    setNgoModal(true);
  };

  // ✅ SAVE NGO → BACKEND
  const saveNgo = async () => {
    if (!ngoForm.name) {
      toast({ title: "Name required", variant: "destructive" });
      return;
    }

    await fetch("http://localhost:5000/api/ngos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(ngoForm),
    });

    toast({ title: "NGO saved" });
    setNgoModal(false);

    fetch("http://localhost:5000/api/ngos")
      .then(res => res.json())
      .then(data => setNgos(data));
  };

  // ✅ DELETE NGO → BACKEND
  const deleteNgo = async (id: string) => {
    await fetch(`http://localhost:5000/api/ngos/${id}`, {
      method: "DELETE",
    });

    toast({ title: "NGO deleted" });

    fetch("http://localhost:5000/api/ngos")
      .then(res => res.json())
      .then(data => setNgos(data));
  };

  // ✅ CORRECT TOTALS
  const totalDon = donations.reduce((s, d) => s + (Number(d.amount) || 0), 0);
  const totalExp = expenses.reduce((s, e) => s + (Number(e.amount) || 0), 0);

  return (
    <div className="min-h-screen pt-16 flex">

      {/* Sidebar */}
      <aside className="w-64 bg-sidebar border-r hidden md:block min-h-[calc(100vh-4rem)]">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8">
            <Heart className="h-5 w-5 text-sidebar-primary" />
            <span className="font-display font-bold text-sidebar-foreground">Admin Panel</span>
          </div>

          <nav className="space-y-1">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 ${
                  activeTab === t.id ? "bg-sidebar-accent text-sidebar-primary" : ""
                }`}
              >
                <t.icon className="h-4 w-4" />
                {t.label}
              </button>
            ))}
          </nav>
        </div>
      </aside>

      {/* MAIN */}
      <main className="flex-1 p-6 md:p-8 pb-24 md:pb-8">

        {/* OVERVIEW */}
        {activeTab === "overview" && (
          <motion.div className="space-y-6">
            <h2 className="text-2xl font-bold">Dashboard Overview</h2>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardContent>
                  NGOs: {ngos.length}
                </CardContent>
              </Card>

              <Card>
                <CardContent>
                  Donations: ₹{totalDon}
                </CardContent>
              </Card>

              <Card>
                <CardContent>
                  Expenses: ₹{totalExp}
                </CardContent>
              </Card>

              <Card>
                <CardContent>
                  Net: ₹{totalDon - totalExp}
                </CardContent>
              </Card>
            </div>
          </motion.div>
        )}

        {/* NGOs */}
        {activeTab === "ngos" && (
          <div>
            <Button onClick={() => openNgoModal()}>
              <Plus /> Add NGO
            </Button>

            {ngos.map((ngo: any) => (
              <Card key={ngo._id}>
                <CardContent>
                  <p>{ngo.name}</p>
                  <Button onClick={() => deleteNgo(ngo._id)}>
                    <Trash2 />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* DONATIONS */}
        {activeTab === "donations" && (
          <div>
            {donations.map((d: any) => {
              const ngoId = getNgoId(d);
              const ngo = ngos.find((n: any) => String(n._id) === String(ngoId));

              return (
                <Card key={d._id}>
                  <CardContent>
                    <p>{d.name}</p>
                    <p>{ngo ? ngo.name : "-"}</p>
                    <p>₹{d.amount}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

      </main>

      {/* NGO MODAL */}
      <Dialog open={ngoModal} onOpenChange={setNgoModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add NGO</DialogTitle>
          </DialogHeader>

          <Input
            value={ngoForm.name}
            onChange={(e) => setNgoForm({ ...ngoForm, name: e.target.value })}
          />

          <Button onClick={saveNgo}>Save</Button>
        </DialogContent>
      </Dialog>

    </div>
  );
}