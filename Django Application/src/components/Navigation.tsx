import { Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navigation = () => {
  return (
    <nav className="gradient-nav border-b border-border/50 backdrop-blur-sm fixed w-full top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <Shield className="h-8 w-8 text-primary shadow-glow" />
            <span className="text-2xl font-bold text-gradient">DeepGuard</span>
          </div>

          {/* Navigation Items */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-foreground hover:text-primary transition-colors duration-300">
              Home
            </a>
            <a href="#detection" className="text-foreground hover:text-primary transition-colors duration-300">
              Detection
            </a>
            <a href="#technology" className="text-foreground hover:text-primary transition-colors duration-300">
              Technology
            </a>
            <a href="#about" className="text-foreground hover:text-primary transition-colors duration-300">
              About
            </a>
            <a href="#contact" className="text-foreground hover:text-primary transition-colors duration-300">
              Contact
            </a>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navigation;