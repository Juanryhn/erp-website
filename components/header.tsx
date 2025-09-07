"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { LoginModal } from "@/components/login-modal"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLoginOpen, setIsLoginOpen] = useState(false)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
    setIsMenuOpen(false) // Close mobile menu after clicking
  }

  return (
    <>
      <header className="bg-primary text-primary-foreground sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-accent-foreground font-bold text-lg">E</span>
              </div>
              <span className="text-xl font-bold">ERPro</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection("features")} className="hover:text-accent transition-colors">
                Features
              </button>
              <button onClick={() => scrollToSection("about")} className="hover:text-accent transition-colors">
                About
              </button>
              <button onClick={() => scrollToSection("pricing")} className="hover:text-accent transition-colors">
                Pricing
              </button>
              <button onClick={() => scrollToSection("contact")} className="hover:text-accent transition-colors">
                Contact
              </button>
            </nav>

            <div className="hidden md:flex items-center space-x-4">
              <Button
                variant="ghost"
                className="text-primary-foreground hover:text-accent hover:bg-primary-foreground/10"
                onClick={() => setIsLoginOpen(true)}
              >
                Login
              </Button>
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">Get Started</Button>
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 border-t border-primary-foreground/20">
              <div className="flex flex-col space-y-4 mt-4">
                <button
                  onClick={() => scrollToSection("features")}
                  className="hover:text-accent transition-colors text-left"
                >
                  Features
                </button>
                <button
                  onClick={() => scrollToSection("about")}
                  className="hover:text-accent transition-colors text-left"
                >
                  About
                </button>
                <button
                  onClick={() => scrollToSection("pricing")}
                  className="hover:text-accent transition-colors text-left"
                >
                  Pricing
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="hover:text-accent transition-colors text-left"
                >
                  Contact
                </button>
                <div className="flex flex-col space-y-2 pt-4 border-t border-primary-foreground/20">
                  <Button
                    variant="ghost"
                    className="text-primary-foreground hover:text-accent hover:bg-primary-foreground/10 justify-start"
                    onClick={() => setIsLoginOpen(true)}
                  >
                    Login
                  </Button>
                  <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">Get Started</Button>
                </div>
              </div>
            </nav>
          )}
        </div>
      </header>

      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </>
  )
}
