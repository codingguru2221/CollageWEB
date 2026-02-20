
import { Link } from "wouter";
import { navLinks } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import logo from "@/assets/logo.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-sm py-2" : "bg-transparent py-4 text-white"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 z-50">
          <img src={logo} alt="Bhopal Institute of Technology and Science" className="h-10 w-10 object-contain" />
          <span className={`font-serif font-bold text-xl tracking-tight ${scrolled ? "text-primary" : "text-white"}`}>
            Bhopal Institute of Technology and Science
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href}>
              <span className={`text-sm font-medium hover:text-secondary transition-colors cursor-pointer ${scrolled ? "text-slate-700" : "text-white/90"}`}>
                {link.name}
              </span>
            </Link>
          ))}
          <Button variant={scrolled ? "default" : "secondary"} size="sm" className="font-medium">
            Apply Now
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden z-50 p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <X className={scrolled ? "text-slate-900" : "text-white"} />
          ) : (
            <Menu className={scrolled ? "text-slate-900" : "text-white"} />
          )}
        </button>

        {/* Mobile Nav Overlay */}
        {isOpen && (
          <div className="fixed inset-0 bg-white z-40 flex flex-col items-center justify-center gap-8 md:hidden animate-in fade-in slide-in-from-top-10 duration-300">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href} onClick={() => setIsOpen(false)}>
                <span className="text-2xl font-serif text-slate-800 hover:text-primary transition-colors">
                  {link.name}
                </span>
              </Link>
            ))}
            <Button size="lg" className="mt-4">
              Apply Now
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
}
