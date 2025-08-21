"use client"

import { ThemeToggle } from "@/components/theme-toggle"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Award, Leaf, Menu, Sparkles, TrendingUp, X } from "lucide-react"
import { useState } from "react"

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="border-b bg-white/80 backdrop-blur-sm dark:bg-gray-900/80 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <a href="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
              {/* <Leaf className="h-6 w-6 md:h-8 md:w-8 text-green-600" /> */}
              <img src="logo.png" alt="Not Found" className="h-6 w-6 md:h-8 md:w-8 text-green-600"/>
              <span className="whitespace-nowrap text-lg md:text-xl font-semibold text-green-800 dark:text-green-200">3R Zero Waste</span>
            </a>
          </div>

          <nav className="hidden md:flex items-center justify-center space-x-6 w-full">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 px-3 py-1.5 bg-green-50 dark:bg-green-900/20 rounded-full">
                <TrendingUp className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium text-green-700 dark:text-green-300">Live Calculator</span>
              </div>

              <div className="flex items-center space-x-2 px-3 py-1.5 bg-blue-50 dark:bg-blue-900/20 rounded-full">
                <Award className="h-4 w-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-700 dark:text-blue-300">PDF Reports</span>
              </div>

              <Badge
                variant="secondary"
                className="bg-gradient-to-r from-green-100 to-blue-100 dark:from-green-900/30 dark:to-blue-900/30 text-green-800 dark:text-green-200 border-0"
              >
                <Sparkles className="h-3 w-3 mr-1" />
                Free Tool
              </Badge>
            </div>
          </nav>

          {/* Desktop Controls - removed LanguageSwitcher */}
          <div className="hidden md:flex items-center space-x-2">
            <ThemeToggle />
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="h-9 w-9 px-0"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-green-200 dark:border-green-800">
            <nav className="flex flex-col space-y-3 pt-4">
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="flex items-center space-x-2 px-3 py-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <TrendingUp className="h-4 w-4 text-green-600" />
                  <span className="text-sm font-medium text-green-700 dark:text-green-300">Calculator</span>
                </div>

                <div className="flex items-center space-x-2 px-3 py-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <Award className="h-4 w-4 text-blue-600" />
                  <span className="text-sm font-medium text-blue-700 dark:text-blue-300">Reports</span>
                </div>
              </div>

              <div className="flex justify-center">
                <Badge
                  variant="secondary"
                  className="bg-gradient-to-r from-green-100 to-blue-100 dark:from-green-900/30 dark:to-blue-900/30 text-green-800 dark:text-green-200 border-0"
                >
                  <Sparkles className="h-3 w-3 mr-1" />
                  Free Environmental Tool
                </Badge>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
