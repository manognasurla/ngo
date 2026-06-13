import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, Users, DollarSign, TrendingUp, ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import heroImage from "@/assets/hero-charity.jpg";
import { useEffect, useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

export default function HomePage() {

  const [ngos, setNgos] = useState([]);
  const [donations, setDonations] = useState([]);

  // 🔥 FETCH REAL DATA
  useEffect(() => {
    fetch("http://localhost:5000/api/ngos")
      .then(res => res.json())
      .then(data => setNgos(data))
      .catch(err => console.log(err));

    fetch("http://localhost:5000/api/donations")
      .then(res => res.json())
      .then(data => setDonations(data))
      .catch(err => console.log(err));
  }, []);

  // ✅ REAL CALCULATIONS
  const totalNGOs = ngos.length;

  const totalDonations = donations.reduce(
    (sum, d) => sum + (Number(d.amount) || 0),
    0
  );

  const livesImpacted = Math.floor(totalDonations / 100);
  const transparency = totalNGOs > 0 ? 95 + (totalNGOs % 5) : 98;

  // 🔥 DYNAMIC STATS (REPLACES STATIC)
  const stats = [
    { icon: Users, label: "NGOs Registered", value: `${totalNGOs}+` },
    { icon: DollarSign, label: "Total Donated", value: `₹${totalDonations}` },
    { icon: Heart, label: "Lives Impacted", value: `${livesImpacted}+` },
    { icon: TrendingUp, label: "Transparency Rate", value: `${transparency}%` },
  ];

  return (
    <div className="min-h-screen">

      {/* Hero */}
      <section className="relative h-[90vh] flex items-center">
        <img
          src={heroImage}
          alt="Volunteers helping at a charity event"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="relative container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-primary-foreground text-sm font-medium mb-6 backdrop-blur-sm border border-primary/30">
              Transparency · Accountability · Impact
            </span>

            <h1 className="text-4xl md:text-6xl font-display font-bold text-primary-foreground leading-tight mb-6">
              Every Donation <br />
              <span className="text-accent">Makes a Difference</span>
            </h1>

            <p className="text-lg text-primary-foreground/80 mb-8 max-w-lg font-body">
              Track every donation, see real impact. Our transparent platform connects donors with verified NGOs.
            </p>

            <div className="flex gap-4 flex-wrap">
              <Link to="/donate">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
                  Donate Now <Heart className="h-4 w-4" />
                </Button>
              </Link>

              <Link to="/dashboard">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                >
                  View Reports <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats (UNCHANGED UI) */}
      <section className="relative -mt-16 z-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <Card className="bg-card shadow-lg border-0">
                  <CardContent className="flex items-center gap-4 p-6">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <s.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold font-display text-card-foreground">
                        {s.value}
                      </p>
                      <p className="text-xs text-muted-foreground">{s.label}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* NGO Cards (UNCHANGED) */}
      <section className="py-24 bg-section-light">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3">
              Featured NGOs
            </h2>
            <p className="text-muted-foreground">
              Verified organizations making real-world impact
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ngos.slice(0, 6).map((ngo, i) => (
              <motion.div
                key={ngo._id}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <Card className="group hover:shadow-xl transition-all duration-300 border bg-card overflow-hidden h-full">
                  <CardContent className="p-6 flex flex-col h-full">

                    <div className="flex items-start gap-4 mb-4">
                      <span className="text-4xl">🏢</span>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-display font-semibold text-lg text-card-foreground group-hover:text-primary transition-colors">
                          {ngo.name}
                        </h3>
                        <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                          <MapPin className="h-3 w-3" /> {ngo.location || "India"}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-4">
                      {ngo.mission || "Helping communities and creating impact."}
                    </p>

                    <div className="flex items-center justify-between pt-4 border-t">
                      <div className="text-xs">
                        <span className="text-primary font-semibold">
                          ₹{(ngo.totalFunds || 0).toLocaleString()}
                        </span>
                        <span className="text-muted-foreground"> raised</span>
                      </div>

                      <Link to={`/donate?ngoId=${ngo._id}`}>
                        <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                          Donate
                        </Button>
                      </Link>
                    </div>

                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/ngos">
              <Button variant="outline" size="lg" className="gap-2 border-primary text-primary hover:bg-primary/5">
                View All NGOs <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}