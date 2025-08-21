import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Trophy, Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function ExitIntentModal() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [hasShown, setHasShown] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShown) {
        setOpen(true);
        setHasShown(true);
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    
    return () => {
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [hasShown]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      toast({
        title: "Email required",
        description: "Please enter your email address",
        variant: "destructive",
      });
      return;
    }

    // Store email for future marketing
    localStorage.setItem("exitIntentEmail", email);
    
    toast({
      title: "Welcome to the Edge Report!",
      description: "Check your inbox for your first weekly picks",
    });
    
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="bg-black border-yellow-400/30 text-white max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl">
            <Trophy className="h-6 w-6 text-yellow-400" />
            Wait! Get Our Free Edge Report
          </DialogTitle>
        </DialogHeader>
        <DialogDescription className="text-gray-300 space-y-4">
          <p className="text-lg font-semibold">
            Top 3 AI picks + 1 deep dive analysis delivered weekly
          </p>
          
          <div className="bg-oracle-dark/50 p-4 rounded-lg space-y-2">
            <p className="text-sm">Recent win:</p>
            <p className="text-yellow-400 font-bold">
              CeeDee Lamb 147 yards (AI predicted 140+)
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10 bg-oracle-dark border-yellow-400/30 text-white placeholder:text-gray-500"
              />
            </div>
            
            <Button 
              type="submit"
              className="w-full bg-yellow-400 hover:bg-yellow-300 text-black font-bold"
            >
              Get Free Weekly Picks
            </Button>
          </form>

          <p className="text-xs text-gray-500 text-center">
            No spam. Unsubscribe anytime.
          </p>
        </DialogDescription>
      </DialogContent>
    </Dialog>
  );
}