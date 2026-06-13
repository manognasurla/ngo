import { motion } from "framer-motion";
import { Heart, Target, Eye, Shield } from "lucide-react";

const values = [
  { icon: Heart, title: "Compassion", desc: "We believe every act of giving creates ripples of change across communities." },
  { icon: Target, title: "Impact", desc: "Every dollar is tracked to ensure maximum social impact and measurable outcomes." },
  { icon: Eye, title: "Transparency", desc: "Real-time dashboards and reports keep donors informed about how funds are used." },
  { icon: Shield, title: "Trust", desc: "All NGOs are verified and audited to maintain the highest standards of accountability." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Header */}
      <section className="bg-hero-gradient py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mb-4"
          >
            About Chariter
          </motion.h1>
          <p className="text-primary-foreground/80 max-w-lg mx-auto">
            Building bridges between generous hearts and communities in need through complete transparency.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="text-3xl font-display font-bold text-foreground mb-6">Our Mission</h2>
          <p className="text-muted-foreground leading-relaxed text-lg">
            Chariter was founded on the principle that charitable giving should be fully transparent. We connect donors with verified NGOs, providing real-time tracking of every donation and expense. Our platform ensures that generosity reaches those who need it most, with complete accountability at every step.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-section-light">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-display font-bold text-foreground text-center mb-12">Our Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="bg-card rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="inline-flex p-3 rounded-full bg-primary/10 mb-4">
                  <v.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-card-foreground mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
