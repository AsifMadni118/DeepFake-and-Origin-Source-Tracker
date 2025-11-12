import { Shield, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="gradient-dark border-t border-border/50 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <Shield className="h-8 w-8 text-primary shadow-glow" />
              <span className="text-2xl font-bold text-gradient">DeepGuard</span>
            </div>
            <p className="text-muted-foreground mb-6 max-w-md leading-relaxed">
              Advanced deepfake detection technology protecting digital authenticity. 
              Our AI-powered solutions help identify synthetic media with industry-leading accuracy.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>capstone@deepguard.ai</span>
              </div>
              <div className="flex items-center space-x-3 text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>BMSCE, Bangalore</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <div className="space-y-3">
              <a href="#home" className="block text-muted-foreground hover:text-primary transition-colors duration-300">
                Home
              </a>
              <a href="#detection" className="block text-muted-foreground hover:text-primary transition-colors duration-300">
                Detection
              </a>
              <a href="#technology" className="block text-muted-foreground hover:text-primary transition-colors duration-300">
                Technology
              </a>
              <a href="#about" className="block text-muted-foreground hover:text-primary transition-colors duration-300">
                About
              </a>
              <a href="#team" className="block text-muted-foreground hover:text-primary transition-colors duration-300">
                Team
              </a>
            </div>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Resources</h3>
            <div className="space-y-3">
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors duration-300">
                API Documentation
              </a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors duration-300">
                Research Papers
              </a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors duration-300">
                Terms of Service
              </a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors duration-300">
                Support
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-border/50 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-muted-foreground text-center md:text-left">
              © 2025 DeepGuard | Advanced Deepfake Detection System
            </div>
            
            {/* Social Media Links */}
            <div className="flex space-x-6">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-300">
                LinkedIn
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-300">
                Twitter
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-300">
                GitHub
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-300">
                Research
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;