import { motion } from "framer-motion";
import { DollarSign, Users, TrendingDown, BarChart3 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockNGOs, mockDonations } from "@/data/mockData";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Legend,
} from "recharts";
import { useEffect, useState } from "react";

export default function DashboardPage() {

  const [ngos, setNgos] = useState([]);
  const [donations, setDonations] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/ngos")
      .then(res => res.json())
      .then(data => setNgos(data));

    fetch("http://localhost:5000/api/donations")
      .then(res => res.json())
      .then(data => setDonations(data));
  }, []);

  const realNGOs = ngos.length ? ngos : mockNGOs;
  const realDonations = donations.length ? donations : mockDonations;

  // ✅ TOTALS FIX
  const totalDonations = realDonations.reduce((s, d) => s + (Number(d.amount) || 0), 0);
  const totalExpenses = 0; // no backend yet
  const netBalance = totalDonations - totalExpenses;

  // 🔥 NGO ID FIX (old + new data)
  const getNgoId = (d) => {
    let id = d.ngoId;

    if (!id && d.message) {
      const match = d.message.match(/NGO:\s*([a-zA-Z0-9]+)/);
      if (match) id = match[1];
    }

    return id;
  };

  // ✅ GRAPH DATA FIX
  const ngoData = realNGOs.map((ngo) => {
    const ngoId = String(ngo._id || ngo.id);

    let totalDonation = 0;

    realDonations.forEach((d) => {
      const dId = getNgoId(d);

      if (String(dId) === ngoId) {
        totalDonation += Number(d.amount) || 0;
      }
    });

    return {
      name: ngo.name,
      donations: totalDonation,
      expenses: 0,
    };
  });

  const statCards = [
    { icon: Users, label: "Total NGOs", value: realNGOs.length },
    { icon: DollarSign, label: "Total Donations", value: `₹${totalDonations}` },
    { icon: TrendingDown, label: "Total Expenses", value: `₹${totalExpenses}` },
    { icon: BarChart3, label: "Net Balance", value: `₹${netBalance}` },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">

      {/* Header */}
      <section className="bg-hero-gradient py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-primary-foreground">
            Reports Dashboard
          </h1>
        </div>
      </section>

      <div className="container mx-auto px-4 py-10 space-y-8">

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((s) => (
            <motion.div key={s.label}>
              <Card>
                <CardContent className="p-5 flex items-center gap-4">
                  <s.icon />
                  <div>
                    <p className="text-xl font-bold">{s.value}</p>
                    <p className="text-xs">{s.label}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* GRAPH */}
        <Card>
          <CardHeader>
            <CardTitle>NGO-wise Donations vs Expenses</CardTitle>
          </CardHeader>

          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={ngoData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="donations" fill="#2e8b57" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* RECENT DONATIONS (ALIGNED) */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Donations</CardTitle>
          </CardHeader>

          <CardContent>
            <table className="w-full text-sm">
              
              <thead>
                <tr className="border-b text-left">
                  <th className="py-2 px-4">Donor</th>
                  <th className="py-2 px-4">NGO</th>
                  <th className="py-2 px-4 text-right">Amount</th>
                </tr>
              </thead>

              <tbody>
                {realDonations.slice(0, 8).map((d) => {
                  const ngoId = getNgoId(d);

                  const ngo = realNGOs.find(
                    (n) => String(n._id || n.id) === String(ngoId)
                  );

                  return (
                    <tr key={d._id || d.id} className="border-b">
                      <td className="py-2 px-4">{d.name}</td>
                      <td className="py-2 px-4">{ngo ? ngo.name : "-"}</td>
                      <td className="py-2 px-4 text-right font-semibold">
                        ₹{d.amount}
                      </td>
                    </tr>
                  );
                })}
              </tbody>

            </table>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}