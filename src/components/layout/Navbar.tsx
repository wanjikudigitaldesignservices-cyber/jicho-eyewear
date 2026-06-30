"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingCart, User, Search, ChevronDown } from "lucide-react";
import { BRAND, NAV_LINKS } from "@/lib/data";
import { useCartStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  
  const pathname = usePathname();
  const cartItemsCount = useCartStore((state) => state.getCartItemsCount());
  const toggleCart = useCartStore((state) => state.toggleCart);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm py-3"
          : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-full bg-brand-primary flex items-center justify-center text-white font-bold text-xl group-hover:scale-105 transition-transform">
              J
            </div>
            <span className="font-bold text-2xl tracking-tight text-brand-primary-dark">
              {BRAND.name}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => 'children' in link && setActiveDropdown(link.label)}
                onMouseLeave={() => 'children' in link && setActiveDropdown(null)}
              >
                <Link
                  href={link.href}
                  className={cn(
                    "flex items-center gap-1 text-sm font-medium transition-colors hover:text-brand-primary py-2",
                    pathname === link.href || (pathname.startsWith(link.href) && link.href !== "/")
                      ? "text-brand-primary"
                      : "text-brand-text"
                  )}
                >
                  {link.label}
                  {(link as any).children && <ChevronDown className="w-4 h-4" />}
                </Link>

                {/* Dropdown indicator */}
                {(pathname === link.href || (pathname.startsWith(link.href) && link.href !== "/")) && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-brand-accent rounded-full"
                    initial={false}
                  />
                )}

                {/* Desktop Dropdown */}
                {(link as any).children && (
                  <AnimatePresence>
                    {activeDropdown === link.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 w-48 bg-white shadow-lg rounded-lg overflow-hidden py-2 border border-gray-100"
                      >
                        {(link as any).children.map((child: any) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            className="block px-4 py-2 text-sm text-brand-text hover:bg-brand-surface-alt hover:text-brand-primary transition-colors"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button className="hidden sm:flex p-2 text-brand-text hover:text-brand-primary transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <Link href="/account" className="hidden sm:flex p-2 text-brand-text hover:text-brand-primary transition-colors">
              <User className="w-5 h-5" />
            </Link>
            <button
              onClick={toggleCart}
              className="relative p-2 text-brand-text hover:text-brand-primary transition-colors group"
            >
              <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" />
              {cartItemsCount > 0 && (
                <span className="absolute top-0 right-0 bg-brand-accent text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartItemsCount}
                </span>
              )}
            </button>
            <Link
              href="/book"
              className="hidden md:inline-flex items-center justify-center bg-brand-primary hover:bg-brand-primary-light text-white px-5 py-2 rounded-full text-sm font-medium transition-all hover:shadow-md hover:scale-[1.02] active:scale-[0.98]"
            >
              Book Exam
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden p-2 text-brand-text"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <div key={link.label} className="flex flex-col gap-2">
                  <Link
                    href={link.href}
                    className="text-lg font-medium text-brand-text hover:text-brand-primary"
                  >
                    {link.label}
                  </Link>
                  {(link as any).children && (
                    <div className="pl-4 flex flex-col gap-2 border-l-2 border-gray-100 ml-2">
                      {(link as any).children.map((child: any) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="text-brand-text-muted hover:text-brand-primary"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-4 border-t border-gray-100 flex flex-col gap-4">
                <Link
                  href="/account"
                  className="flex items-center gap-2 text-brand-text font-medium"
                >
                  <User className="w-5 h-5" />
                  My Account
                </Link>
                <Link
                  href="/book"
                  className="bg-brand-primary text-white text-center py-3 rounded-lg font-medium"
                >
                  Book an Eye Exam
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
