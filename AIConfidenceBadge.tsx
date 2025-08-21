import { Badge } from "@/components/ui/badge";
import { TrendingUp, Info } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useState } from "react";

interface AIConfidenceBadgeProps {
  confidence: number;
  edge?: number;
  type?: "percentage" | "edge";
}

export function AIConfidenceBadge({ confidence, edge, type = "percentage" }: AIConfidenceBadgeProps) {
  const [open, setOpen] = useState(false);

  const getColor = () => {
    if (confidence >= 80) return "bg-green-500/20 text-green-400 border-green-400/30";
    if (confidence >= 60) return "bg-yellow-500/20 text-yellow-400 border-yellow-400/30";
    return "bg-red-500/20 text-red-400 border-red-400/30";
  };

  return (
    <>
      <Badge 
        className={`${getColor()} cursor-pointer hover:scale-105 transition-all`}
        onClick={() => setOpen(true)}
      >
        <TrendingUp className="h-3 w-3 mr-1" />
        {type === "percentage" ? `${confidence}% AI` : `${edge}% Edge`}
      </Badge>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-oracle-dark border-oracle-primary/30 text-white">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Info className="h-5 w-5 text-oracle-primary" />
              Why This Confidence Score?
            </DialogTitle>
          </DialogHeader>
          <DialogDescription className="text-gray-300 space-y-3">
            <div>
              <strong className="text-oracle-primary">AI Confidence: {confidence}%</strong>
            </div>
            
            <div className="space-y-2">
              <p className="font-semibold">3 Key Factors:</p>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>Historical performance trends over last 5 games</li>
                <li>Matchup advantage against opposing defense</li>
                <li>Recent injury reports and practice participation</li>
              </ul>
            </div>

            {edge && (
              <div>
                <strong className="text-yellow-400">Edge: {edge}%</strong>
                <p className="text-sm mt-1">
                  This player is projected to outperform market expectations by {edge}%
                </p>
              </div>
            )}

            <div className="bg-oracle-dark/50 p-3 rounded">
              <p className="text-xs text-gray-400">
                Our AI analyzes 200+ data points including weather, coaching tendencies, 
                and real-time Vegas odds to generate these predictions.
              </p>
            </div>
          </DialogDescription>
        </DialogContent>
      </Dialog>
    </>
  );
}