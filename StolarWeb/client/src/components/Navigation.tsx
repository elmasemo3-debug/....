import { useState } from 'react'
import { Link, useLocation } from 'wouter'
import { Menu, X, Hammer, Home, ImageIcon, DollarSign, Mail } from 'lucide-react'
import { Button } from './ui/button'
import { cn } from '@/lib/utils'

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [location] = useLocation()

  const navItems = [
    { href: '/', label: 'Početna', icon: Home },
    { href: '/galerija', label: 'Galerija', icon: ImageIcon },
    { href: '/cijene', label: 'Cijene', icon: DollarSign },
    { href: '/kontakt', label: 'Kontakt', icon: Mail },
  ]

  return (
    <nav className="fixed top-0 w-full z-50 glass border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link 
            href="/" 
            className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
            data-testid="link-home"
          >
            <div className="wood-gradient p-2 rounded-lg">
              <Hammer className="h-6 w-6 text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-wood-brown">Ernad Tralješić</h1>
              <p className="text-sm text-muted-foreground">Stolar</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = location === item.href
              return (
                <Link 
                  key={item.href} 
                  href={item.href}
                  data-testid={`link-${item.label.toLowerCase()}`}
                >
                  <div className={cn(
                    "flex items-center space-x-2 px-3 py-2 rounded-md transition-all duration-200 hover:bg-accent",
                    isActive && "wood-gradient text-white"
                  )}>
                    <Icon className="h-4 w-4" />
                    <span className="font-medium">{item.label}</span>
                  </div>
                </Link>
              )
            })}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              data-testid="button-mobile-menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 animate-fade-in-up">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive = location === item.href
                return (
                  <Link 
                    key={item.href} 
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    data-testid={`link-mobile-${item.label.toLowerCase()}`}
                  >
                    <div className={cn(
                      "flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 hover:bg-accent",
                      isActive && "wood-gradient text-white"
                    )}>
                      <Icon className="h-5 w-5" />
                      <span className="font-medium">{item.label}</span>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navigation