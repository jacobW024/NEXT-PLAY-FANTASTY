import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, TrendingUp, TrendingDown, Users, FileText, AlertTriangle, UserX } from "lucide-react";
import { format } from "date-fns";

interface BreakingNewsItem {
  id: number;
  title: string;
  description: string;
  category: string;
  impact: string;
  fantasyRelevance: string;
  source: string;
  isBreaking: boolean;
  publishedAt: string;
}

export function BreakingNews() {
  const { data: news, isLoading } = useQuery<BreakingNewsItem[]>({
    queryKey: ["/api/nfl/breaking-news"],
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="glass-morphism animate-pulse">
            <CardContent className="p-4">
              <div className="h-6 bg-oracle-emerald/20 rounded w-3/4 mb-2" />
              <div className="h-4 bg-oracle-emerald/10 rounded w-full mb-2" />
              <div className="h-4 bg-oracle-emerald/10 rounded w-5/6" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "injury":
        return <AlertTriangle className="h-4 w-4" />;
      case "trade":
        return <TrendingUp className="h-4 w-4" />;
      case "suspension":
        return <UserX className="h-4 w-4" />;
      case "signing":
        return <Users className="h-4 w-4" />;
      case "release":
        return <TrendingDown className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "high":
        return "bg-oracle-red text-white";
      case "medium":
        return "bg-oracle-gold text-oracle-dark";
      case "low":
        return "bg-oracle-emerald text-white";
      default:
        return "bg-gray-600 text-white";
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-bold font-bold text-2xl text-oracle-gold flex items-center gap-2">
          <AlertCircle className="h-6 w-6 animate-pulse text-oracle-red" />
          Breaking News & Updates
        </h2>
        <Badge className="bg-oracle-red text-white animate-pulse">
          LIVE
        </Badge>
      </div>

      {news?.map((item) => (
        <Card 
          key={item.id} 
          className={`glass-morphism hover-tilt transition-all duration-300 ${
            item.isBreaking ? 'border-oracle-red shadow-lg shadow-oracle-red/20' : 'border-oracle-emerald/20'
          }`}
          data-testid={`news-item-${item.id}`}
        >
          <CardContent className="p-4">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                {item.isBreaking && (
                  <Badge className="bg-oracle-red text-white animate-pulse text-xs">
                    BREAKING
                  </Badge>
                )}
                <Badge variant="outline" className="flex items-center gap-1">
                  {getCategoryIcon(item.category)}
                  {item.category.toUpperCase()}
                </Badge>
                <Badge className={`${getImpactColor(item.impact)}`}>
                  {item.impact.toUpperCase()} IMPACT
                </Badge>
              </div>
              <span className="text-xs text-yellow-400">
                {format(new Date(item.publishedAt), "MMM d, h:mm a")}
              </span>
            </div>

            <h3 className="font-bold text-lg mb-2 text-oracle-light">
              {item.title}
            </h3>

            <p className="text-yellow-400 mb-3">
              {item.description}
            </p>

            {item.fantasyRelevance && (
              <div className="bg-oracle-dark/50 rounded-lg p-3 border border-oracle-gold/20">
                <div className="flex items-start gap-2">
                  <Badge className="bg-oracle-gold text-oracle-dark text-xs">
                    FANTASY IMPACT
                  </Badge>
                  <p className="text-sm text-oracle-light flex-1">
                    {item.fantasyRelevance}
                  </p>
                </div>
              </div>
            )}

            {item.source && (
              <div className="mt-2 text-xs text-yellow-400">
                Source: {item.source}
              </div>
            )}
          </CardContent>
        </Card>
      ))}

      {(!news || news.length === 0) && (
        <Card className="glass-morphism">
          <CardContent className="p-8 text-center">
            <AlertCircle className="h-12 w-12 text-oracle-emerald mx-auto mb-4" />
            <p className="text-yellow-400">No breaking news at this time</p>
            <p className="text-sm text-yellow-400 mt-2">Check back for updates</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}