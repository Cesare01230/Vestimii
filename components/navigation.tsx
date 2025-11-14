"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from 'lucide-react'
import { Button } from "@/components/ui/button"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/features", label: "Funzionalità" },
  { href: "/how-it-works", label: "Come Funziona" },
  { href: "/pricing", label: "Prezzi" },
  { href: "/demo", label: "Demo" },
  { href: "/about", label: "Chi Siamo" },
  { href: "/contact", label: "Contatti" },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-card/95 backdrop-blur-md border-b border-border sticky top-0 z-50 transition-all duration-300">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-2xl font-bold text-foreground hover:text-primary transition-all duration-300 hover:scale-105">
            VESTIMI
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-foreground hover:text-primary transition-all duration-300 hover:scale-110 relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </Link>
            ))}
            <Button asChild size="sm" className="ml-4 hover:scale-105 transition-transform duration-300 hover-glow">
              <Link href="/preorder">Pre-order</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-foreground hover:text-primary transition-all duration-300 hover:scale-110"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <X className="h-6 w-6 rotate-90 transition-transform duration-300" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-3 animate-slide-in">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block text-sm font-medium text-foreground hover:text-primary transition-all duration-300 py-2 hover:translate-x-2"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Button asChild className="w-full mt-4 hover:scale-105 transition-transform duration-300">
              <Link href="/preorder">Pre-order</Link>
            </Button>
          </div>
        )}
      </div>
    </nav>
  )
}
