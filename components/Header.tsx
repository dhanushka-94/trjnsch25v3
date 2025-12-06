"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navigationItems = [
  {
    title: "About",
    href: "/about",
    submenu: [
      { title: "Our Story", href: "/about/our-story" },
      { title: "Founder's Message", href: "/about/founders-message" },
      { title: "Director's Message", href: "/about/directors-message" },
      { title: "Advisory Council / Governance", href: "/about/governance" },
      { title: "Mission, Vision & Core Values", href: "/about/mission-vision" },
      { title: "The Lyceumer Concept", href: "/about/lyceumer-concept" },
      { title: "Sustainability & Policies", href: "/about/sustainability" },
    ],
  },
  {
    title: "Branches",
    href: "/branches",
    submenu: [
      { title: "Nugegoda", href: "/branches/nugegoda" },
      { title: "Wattala", href: "/branches/wattala" },
      { title: "Panadura", href: "/branches/panadura" },
      { title: "Ratnapura", href: "/branches/ratnapura" },
      { title: "Gampaha", href: "/branches/gampaha" },
      { title: "Kurunegala", href: "/branches/kurunegala" },
      { title: "Kandana", href: "/branches/kandana" },
      { title: "Anuradhapura", href: "/branches/anuradhapura" },
      { title: "Avissawella", href: "/branches/avissawella" },
      { title: "Other Branches", href: "/branches/other" },
      { title: "Leaf Schools (Pre-Primary)", href: "/branches/leaf-schools" },
    ],
  },
  {
    title: "Facilities",
    href: "/facilities",
    submenu: [
      { title: "School Facilities Overview", href: "/facilities/overview" },
      { title: "Campus Infrastructure", href: "/facilities/infrastructure" },
      { title: "Classrooms", href: "/facilities/classrooms" },
      { title: "Labs", href: "/facilities/labs" },
      { title: "Libraries", href: "/facilities/libraries" },
      { title: "Sports Facilities", href: "/facilities/sports" },
      { title: "Extracurricular Facilities", href: "/facilities/extracurricular" },
    ],
  },
  {
    title: "Curriculum",
    href: "/curriculum",
    submenu: [
      { title: "Overview", href: "/curriculum/overview" },
      { title: "National Curriculum", href: "/curriculum/national" },
      { title: "International Curriculum", href: "/curriculum/international" },
      { title: "Global Foundation Programme", href: "/curriculum/foundation" },
      { title: "Primary School", href: "/curriculum/primary" },
      { title: "Middle School", href: "/curriculum/middle" },
      { title: "Upper School", href: "/curriculum/upper" },
    ],
  },
  {
    title: "News & Blogs",
    href: "/news",
    submenu: [
      { title: "Latest News", href: "/news/latest" },
      { title: "School Updates", href: "/news/updates" },
      { title: "Achievements", href: "/news/achievements" },
      { title: "Editorials / Articles", href: "/news/editorials" },
    ],
  },
  {
    title: "Publications",
    href: "/publications",
    submenu: [
      { title: "Magazines: Blossoms", href: "/publications/blossoms" },
      { title: "Magazines: Saroja", href: "/publications/saroja" },
      { title: "Newsletters", href: "/publications/newsletters" },
      { title: "Annual Publications", href: "/publications/annual" },
    ],
  },
  {
    title: "Admissions",
    href: "/admissions",
  },
  {
    title: "Bookshops",
    href: "/bookshops",
  },
  {
    title: "Careers",
    href: "/careers",
  },
  {
    title: "Contact",
    href: "/contact",
  },
];

function DropdownMenu({ item }: { item: typeof navigationItems[0] }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        onMouseEnter={() => setIsOpen(true)}
        className={`flex items-center gap-1 px-3 py-2 text-sm font-medium transition-all rounded-md ${
          isOpen
            ? "text-primary bg-blue-50"
            : "text-gray-700 hover:text-primary hover:bg-blue-50"
        }`}
      >
        {item.title}
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      {isOpen && (
        <div
          className="absolute top-full left-0 mt-1 w-64 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50 animate-fade-in"
          onMouseLeave={() => setIsOpen(false)}
        >
          <Link
            href={item.href}
            className="block px-4 py-2 text-sm font-semibold text-primary hover:bg-blue-50 rounded-md mx-1 transition-colors"
            onClick={() => setIsOpen(false)}
          >
            View All {item.title}
          </Link>
          <div className="border-t border-gray-100 my-1"></div>
          <div className="max-h-96 overflow-y-auto">
            {item.submenu?.map((subItem) => (
              <Link
                key={subItem.title}
                href={subItem.href}
                className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-primary transition-colors rounded-md mx-1"
                onClick={() => setIsOpen(false)}
              >
                {subItem.title}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white shadow-sm backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between">
          {/* Logo - Centered */}
          <div className="flex-1 flex justify-center">
            <Link
              href="/"
              className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
            >
              <div className="flex flex-col items-center">
                <h1 className="text-2xl font-bold text-primary">TROJAN</h1>
                <p className="text-xs text-muted-foreground">International School</p>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 flex-1 justify-end">
            {navigationItems.map((item) =>
              item.submenu ? (
                <DropdownMenu key={item.title} item={item} />
              ) : (
                <Link
                  key={item.title}
                  href={item.href}
                  className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-primary transition-colors rounded-md hover:bg-blue-50 whitespace-nowrap"
                >
                  {item.title}
                </Link>
              )
            )}
          </nav>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-gray-700">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <SheetHeader>
                  <SheetTitle className="text-left">Menu</SheetTitle>
                </SheetHeader>
                <nav className="mt-8 flex flex-col space-y-1">
                  {navigationItems.map((item) => (
                    <div key={item.title} className="border-b border-gray-100 pb-2 mb-2">
                      {item.submenu ? (
                        <div className="space-y-1">
                          <Link
                            href={item.href}
                            className="block text-base font-semibold text-primary py-2 hover:text-blue-700"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {item.title}
                          </Link>
                          <div className="ml-4 space-y-1">
                            {item.submenu.map((subItem) => (
                              <Link
                                key={subItem.title}
                                href={subItem.href}
                                className="block text-sm text-gray-600 hover:text-primary py-1.5 transition-colors"
                                onClick={() => setMobileMenuOpen(false)}
                              >
                                {subItem.title}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <Link
                          href={item.href}
                          className="block text-base font-semibold text-primary py-2 hover:text-blue-700 transition-colors"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {item.title}
                        </Link>
                      )}
                    </div>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
