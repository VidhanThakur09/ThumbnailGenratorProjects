import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

const Navigation = () => {
  return (
    <nav className="fixed h-16 top-0 left-4 right-4 z-50 glass-card rounded-none border-l-0 border-r-0 border-t-0" style={{padding:'1rem ', marginTop:'1rem'}}>
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Sparkles className="h-6 w-6 text-lavender" />
            <span className="text-lg font-bold gradient-text">Thumbnail Maker</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-6">
            <a href="#" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
              Home
            </a>
            <a href="#" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
              Gallery
            </a>
            <a href="#" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
              Pricing
            </a>
            <a href="#" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
              Help
            </a>
          </div>
          
          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="sm" className="text-foreground/80 hover:text-foreground text-sm px-3 py-1">
              Sign In
            </Button>
            <Button size="sm" className="glass-glow text-sm px-4 py-1">
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;