import Link from "next/link";
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react";

const branches = [
  { name: "Nugegoda", href: "/branches/nugegoda" },
  { name: "Wattala", href: "/branches/wattala" },
  { name: "Panadura", href: "/branches/panadura" },
  { name: "Ratnapura", href: "/branches/ratnapura" },
  { name: "Gampaha", href: "/branches/gampaha" },
  { name: "Kurunegala", href: "/branches/kurunegala" },
  { name: "Kandana", href: "/branches/kandana" },
  { name: "Anuradhapura", href: "/branches/anuradhapura" },
  { name: "Avissawella", href: "/branches/avissawella" },
];

const quickLinks = [
  { name: "About", href: "/about" },
  { name: "Admissions", href: "/admissions" },
  { name: "Curriculum", href: "/curriculum" },
  { name: "Facilities", href: "/facilities" },
  { name: "News & Blogs", href: "/news" },
  { name: "Careers", href: "/careers" },
  { name: "Contact", href: "/contact" },
];

const legalLinks = [
  { name: "Privacy Policy", href: "/legal/privacy" },
  { name: "Terms of Use", href: "/legal/terms" },
  { name: "Linking Policy", href: "/legal/linking" },
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* School Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Trojan International School</h3>
            <p className="text-slate-300 mb-4">
              Excellence in Education Since 1998
            </p>
            <div className="space-y-2 text-sm text-slate-300">
              <div className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
                <span>328/3, Ma-Oya Garden, Colombo Road, Mawanella, Sri Lanka</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <a href="tel:+94771868683" className="hover:text-white">
                  077 186 8683
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <a href="mailto:info@trojaninternational.lk" className="hover:text-white">
                  info@trojaninternational.lk
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Branches */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Branches</h3>
            <ul className="space-y-2">
              {branches.map((branch) => (
                <li key={branch.name}>
                  <Link
                    href={branch.href}
                    className="text-slate-300 hover:text-white transition-colors text-sm"
                  >
                    {branch.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media & Legal */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Connect With Us</h3>
            <div className="flex space-x-4 mb-6">
              <a
                href="#"
                className="text-slate-300 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-slate-300 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-slate-300 hover:text-white transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-slate-300 hover:text-white transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-2">Legal</h4>
              <ul className="space-y-1">
                {legalLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-slate-300 hover:text-white transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-slate-400 text-sm">
              © {new Date().getFullYear()} Trojan International School. All rights reserved.
            </p>
            <p className="text-slate-400 text-sm">
              Developed by{" "}
              <a
                href="https://olexto.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 transition-colors font-medium"
              >
                olexto Digital Solutions (Pvt) Ltd
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

