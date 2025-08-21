import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { 
  Send, 
  Bot, 
  User, 
  Sparkles,
  TrendingUp,
  Shield,
  Trophy,
  AlertCircle,
  Loader2
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "👋 Welcome to your AI Oracle Assistant! I'm here to help you dominate your fantasy league. Ask me about player projections, trade advice, lineup optimization, or any fantasy football strategy!",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { user } = useAuth();
  const { toast } = useToast();

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await apiRequest('POST', '/api/ai-assistant', {
        message: userMessage.content,
        context: {
          subscriptionTier: user?.subscriptionTier,
          week: 18, // Current week
          season: 2024
        }
      });

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.message,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to get AI response. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const suggestedQuestions = [
    "Who should I start this week?",
    "Is this trade fair?",
    "Best waiver wire pickups?",
    "Playoff strategy tips?"
  ];

  const isPremium = user?.subscriptionTier === 'silver' || user?.subscriptionTier === 'gold';

  return (
    <Card className="glass-premium border-oracle-emerald/30 h-[600px] flex flex-col">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bot className="h-6 w-6 text-oracle-emerald animate-pulse" />
            <span className="font-bold font-bold text-2xl text-oracle-emerald neon-glow">
              AI Oracle Assistant
            </span>
          </div>
          {isPremium ? (
            <Badge className="glass-premium border-oracle-gold text-oracle-gold px-3 py-1">
              <Sparkles className="h-4 w-4 mr-1" />
              Premium
            </Badge>
          ) : (
            <Badge className="glass-dark border-gray-500 text-yellow-400 px-3 py-1">
              Limited
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      
      <CardContent className="flex-1 flex flex-col p-0">
        <ScrollArea ref={scrollAreaRef} className="flex-1 px-6">
          <div className="space-y-4 py-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${
                  message.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {message.role === 'assistant' && (
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-oracle-emerald to-oracle-gold flex items-center justify-center">
                    <Bot className="h-5 w-5 text-oracle-dark" />
                  </div>
                )}
                
                <div
                  className={`max-w-[80%] rounded-xl px-4 py-3 ${
                    message.role === 'user'
                      ? 'bg-oracle-emerald/20 border border-oracle-emerald/30 text-oracle-light'
                      : 'glass-dark text-oracle-cream'
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  <span className="text-xs opacity-50 mt-1 block">
                    {message.timestamp.toLocaleTimeString()}
                  </span>
                </div>
                
                {message.role === 'user' && (
                  <div className="w-8 h-8 rounded-full bg-oracle-gold/20 border border-oracle-gold/30 flex items-center justify-center">
                    <User className="h-5 w-5 text-oracle-gold" />
                  </div>
                )}
              </div>
            ))}
            
            {isLoading && (
              <div className="flex gap-3 justify-start">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-oracle-emerald to-oracle-gold flex items-center justify-center">
                  <Bot className="h-5 w-5 text-oracle-dark" />
                </div>
                <div className="glass-dark rounded-xl px-4 py-3">
                  <Loader2 className="h-4 w-4 animate-spin text-oracle-emerald" />
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
        
        {!isPremium && (
          <div className="mx-6 mb-3 p-3 glass-dark rounded-lg border border-oracle-gold/30">
            <div className="flex items-center gap-2 text-sm text-oracle-gold">
              <AlertCircle className="h-4 w-4" />
              <span>Upgrade to Pro for unlimited AI assistance</span>
            </div>
          </div>
        )}
        
        <div className="p-6 pt-3 space-y-3">
          <div className="flex gap-2 flex-wrap">
            {suggestedQuestions.map((question) => (
              <Button
                key={question}
                variant="outline"
                size="sm"
                className="text-xs border-oracle-emerald/30 hover:bg-oracle-emerald/20"
                onClick={() => setInput(question)}
              >
                {question}
              </Button>
            ))}
          </div>
          
          <form onSubmit={handleSubmit} className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything about fantasy football..."
              className="flex-1 bg-oracle-dark/50 border-oracle-emerald/30 text-oracle-light placeholder:text-yellow-400"
              disabled={isLoading || (!isPremium && messages.length > 5)}
            />
            <Button
              type="submit"
              className="btn-premium px-6"
              disabled={isLoading || !input.trim() || (!isPremium && messages.length > 5)}
            >
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </CardContent>
    </Card>
  );
}