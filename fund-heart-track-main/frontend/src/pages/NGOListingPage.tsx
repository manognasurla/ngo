import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function NGOListingPage() {
  const [search, setSearch] = useState("");
  const [ngos, setNgos] = useState([]);

  // 🔥 FETCH REAL DATA FROM BACKEND
  useEffect(() => {
    fetch("http://localhost:5000/api/ngos")
      .then((res) => res.json())
      .then((data) => setNgos(data))
      .catch((err) => console.log(err));
  }, []);

  // 🔥 FILTER BASED ON SEARCH
  const filtered = ngos.filter(
    (n) =>
      n.name?.toLowerCase().includes(search.toLowerCase()) ||
      n.location?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen pt-24 pb-16">
      <section className="bg-hero-gradient py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-display font-bold text-primary-foreground mb-4">
            Our NGOs
          </h1>
          <p className="text-primary-foreground/80 mb-8">
            Browse and support verified organizations
          </p>

          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-card text-card-foreground"
            />
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((ngo, i) => (
              <motion.div
                key={ngo._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow border bg-card">
                  <CardContent className="p-6 flex flex-col h-full">

                    {/* NGO HEADER */}
                    <div className="flex items-start gap-4 mb-4">
                      <span className="text-4xl">🏢</span>
                      <div>
                        <h3 className="font-display font-semibold text-card-foreground">
                          {ngo.name}
                        </h3>

                        <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                          <MapPin className="h-3 w-3" />
                          {ngo.location || "Unknown"}
                        </p>

                        <p className="text-xs text-muted-foreground mt-1">
                          ID: {ngo._id}
                        </p>
                      </div>
                    </div>

                    {/* DESCRIPTION */}
                    <p className="text-sm text-muted-foreground flex-1 mb-4">
                      {ngo.mission || "Helping communities grow and thrive."}
                    </p>

                    {/* FUNDS */}
                    <div className="grid grid-cols-2 gap-2 mb-4 text-xs">
                      <div className="bg-primary/5 rounded-md p-2 text-center">
                        <p className="font-semibold text-primary">
                          ₹{(ngo.totalFunds || 0).toLocaleString()}
                        </p>
                        <p className="text-muted-foreground">Raised</p>
                      </div>

                      <div className="bg-secondary/10 rounded-md p-2 text-center">
                        <p className="font-semibold text-secondary">
                          ₹0
                        </p>
                        <p className="text-muted-foreground">Spent</p>
                      </div>
                    </div>

                    {/* BUTTON */}
                    <Link to={`/donate?ngoId=${ngo._id}`}>
                      <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                        Donate Now
                      </Button>
                    </Link>

                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-muted-foreground py-12">
              No NGOs found matching your search.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}