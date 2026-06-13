import { Heart, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Heart className="h-6 w-6 text-primary fill-primary" />
              <span className="font-display text-xl font-bold">Chariter</span>
            </div>
            <p className="text-sm opacity-70 leading-relaxed">
              Empowering communities through transparent giving and accountability.
            </p>
          </div>
          <div>
            <h4 className="font-display font-semibold mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2 text-sm opacity-70">
              <Link to="/" className="hover:opacity-100 transition-opacity">Home</Link>
              <Link to="/about" className="hover:opacity-100 transition-opacity">About</Link>
              <Link to="/ngos" className="hover:opacity-100 transition-opacity">NGOs</Link>
              <Link to="/donate" className="hover:opacity-100 transition-opacity">Donate</Link>
            </div>
          </div>
          <div>
            <h4 className="font-display font-semibold mb-4">Contact</h4>
            <div className="flex flex-col gap-3 text-sm opacity-70">
              <div className="flex items-center gap-2"><Mail className="h-4 w-4" /> info@chariter.org</div>
              <div className="flex items-center gap-2"><Phone className="h-4 w-4" /> +1 (555) 123-4567</div>
              <div className="flex items-center gap-2"><MapPin className="h-4 w-4" /> New York, NY</div>
            </div>
          </div>
          <div>
            <h4 className="font-display font-semibold mb-4">Newsletter</h4>
            <p className="text-sm opacity-70 mb-3">Stay updated with our impact stories.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-3 py-2 rounded-md bg-background/10 border border-background/20 text-sm text-background placeholder:text-background/50 focus:outline-none focus:border-primary"
              />
            </div>
          </div>
        </div>
        <div className="border-t border-background/10 mt-12 pt-6 text-center text-sm opacity-50">
          © 2026 Chariter. All rights reserved. Built with transparency.
        </div>
      </div>
    </footer>
  );
}
