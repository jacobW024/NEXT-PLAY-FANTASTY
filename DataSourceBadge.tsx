import { Shield, CheckCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

interface DataSourceBadgeProps {
  source: 'sportsdata' | 'espn' | 'theodds' | 'openai';
  className?: string;
}

export function DataSourceBadge({ source, className = "" }: DataSourceBadgeProps) {
  const sources = {
    sportsdata: {
      name: "SportsData.io",
      color: "bg-blue-600",
      description: "Official NFL statistics provider"
    },
    espn: {
      name: "ESPN",
      color: "bg-red-600",
      description: "Live scores and standings"
    },
    theodds: {
      name: "The Odds API",
      color: "bg-green-600",
      description: "Real-time betting lines"
    },
    openai: {
      name: "AI Powered",
      color: "bg-purple-600",
      description: "GPT-4 analysis engine"
    }
  };

  const config = sources[source];

  return (
    <Tooltip>
      <TooltipTrigger>
        <Badge 
          className={`${config.color} text-white border-0 text-xs px-2 py-0.5 flex items-center gap-1 ${className}`}
        >
          <CheckCircle className="h-3 w-3" />
          {config.name}
        </Badge>
      </TooltipTrigger>
      <TooltipContent>
        <p className="text-xs">{config.description}</p>
        <p className="text-xs text-gray-400 mt-1">Verified Data Partner</p>
      </TooltipContent>
    </Tooltip>
  );
}