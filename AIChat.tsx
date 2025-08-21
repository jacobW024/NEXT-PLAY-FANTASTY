import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { apiRequest } from "@/lib/queryClient";

import { Send, Bot, User, Zap, Crown, Lock } from "lucide-react";

interface ChatMessage {
  id: string;
  type: 'user' | 'ai';
  message: string;
  timestamp: Date;
  confidence?: number;
  recommendations?: string[];
}

export function AIChat() {
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      type: 'ai',
      message: `🏈 Welcome to your AI Fantasy Assistant! I'm here to help you dominate your league with data-driven insights.

${user?.subscriptionTier === 'gold' ? '💎 As a Gold member, you have unlimited AI chat access!' : 
  user?.subscriptionTier === 'silver' ? '⭐ As a Silver member, you get 10 AI questions per day.' : 
  '🔒 Upgrade to Silver or Gold for AI chat access.'}

Ask me about:
• Start/sit decisions
• Trade analysis  
• Waiver wire pickups
• Playoff strategy
• Player matchups

What fantasy question can I help you with?`,
      timestamp: new Date(),
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const chatMutation = useMutation({
    mutationFn: async (message: string) => {
      const response = await apiRequest("POST", "/api/ai/chat", {
        message,
        context: {
          week: 18,
          leagueSettings: { scoring: 'PPR', teams: 12 }
        }
      });
      return response.json();
    },
    onSuccess: (data) => {
      const aiMessage: ChatMessage = {
        id: Date.now().toString(),
        type: 'ai',
        message: data.response,
        timestamp: new Date(),
        confidence: data.confidence,
        recommendations: data.recommendations
      };
      
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    },
    onError: (error) => {
      setIsTyping(false);
      
      if (error.message.includes('Unauthorized') || error.message.includes('401')) {
        toast({
          title: "Login Required",
          description: "Please log in to use AI chat",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 1000);
        return;
      }
      
      // Check if it's a subscription error
      if (error.message.includes('requires Silver or Gold')) {
        const upgradeMessage: ChatMessage = {
          id: Date.now().toString(),
          type: 'ai',
          message: '🔒 AI Chat requires a Silver or Gold subscription. Upgrade now to get unlimited access to fantasy insights!',
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, upgradeMessage]);
        return;
      }
      
      toast({
        title: "AI Chat Error",
        description: "Failed to get AI response. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSendMessage = async () => {
    if (!input.trim()) return;
    
    if (!isAuthenticated) {
      toast({
        title: "Login Required",
        description: "Please log in to use AI chat",
        variant: "destructive",
      });
      return;
    }

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      message: input,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);
    
    chatMutation.mutate(input);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const isPremium = user?.subscriptionTier === 'silver' || user?.subscriptionTier === 'gold';
  const isGold = user?.subscriptionTier === 'gold';

  return (
    <Card className="glass-dark border-oracle-gold/40 h-[600px] flex flex-col">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center">
            <Bot className="h-6 w-6 text-oracle-gold mr-2" />
            <span className="text-xl">AI Fantasy Assistant</span>
          </div>
          <div className="flex items-center gap-2">
            {isGold && (
              <Badge className="bg-oracle-gold text-oracle-dark">
                <Crown className="h-3 w-3 mr-1" />
                Gold
              </Badge>
            )}
            {user?.subscriptionTier === 'silver' && (
              <Badge className="bg-oracle-emerald text-oracle-dark">
                <Zap className="h-3 w-3 mr-1" />
                Silver
              </Badge>
            )}
            {!isPremium && (
              <Badge variant="outline" className="border-gray-500 text-yellow-400">
                <Lock className="h-3 w-3 mr-1" />
                Free
              </Badge>
            )}
          </div>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="flex-1 flex flex-col p-0">
        {/* Messages */}
        <ScrollArea className="flex-1 px-6">
          <div className="space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`flex items-start space-x-2 max-w-[85%] ${
                    msg.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                  }`}
                >
                  <div
                    className={`p-2 rounded-full ${
                      msg.type === 'user'
                        ? 'bg-oracle-gold text-oracle-dark'
                        : 'bg-oracle-emerald text-oracle-dark'
                    }`}
                  >
                    {msg.type === 'user' ? (
                      <User className="h-4 w-4" />
                    ) : (
                      <Bot className="h-4 w-4" />
                    )}
                  </div>
                  <div
                    className={`p-3 rounded-lg whitespace-pre-wrap ${
                      msg.type === 'user'
                        ? 'bg-oracle-gold/20 text-oracle-light'
                        : 'bg-oracle-emerald/20 text-oracle-light'
                    }`}
                    data-testid={`message-${msg.type}-${msg.id}`}
                  >
                    {msg.message}
                    
                    {msg.confidence && (
                      <div className="mt-2 text-xs text-yellow-400">
                        Confidence: {(msg.confidence * 100).toFixed(0)}%
                      </div>
                    )}
                    
                    {msg.recommendations && msg.recommendations.length > 0 && (
                      <div className="mt-2 space-y-1">
                        <div className="text-xs font-semibold text-oracle-gold">Quick Actions:</div>
                        {msg.recommendations.map((rec, idx) => (
                          <div key={idx} className="text-xs text-yellow-400">• {rec}</div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex items-start space-x-2">
                  <div className="p-2 rounded-full bg-oracle-emerald text-oracle-dark">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="p-3 rounded-lg bg-oracle-emerald/20 text-oracle-light">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-oracle-emerald rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                      <div className="w-2 h-2 bg-oracle-emerald rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                      <div className="w-2 h-2 bg-oracle-emerald rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
        
        {/* Input */}
        <div className="p-6 pt-4 border-t border-oracle-gold/20">
          {!isPremium ? (
            <div className="text-center p-4 bg-oracle-gold/10 rounded-lg border border-oracle-gold/30">
              <Lock className="h-6 w-6 text-oracle-gold mx-auto mb-2" />
              <p className="text-sm text-yellow-400 mb-3">
                Unlock AI Chat with Silver or Gold subscription
              </p>
              <Button
                onClick={() => window.location.href = '/subscribe'}
                className="bg-oracle-gold text-oracle-dark hover:bg-oracle-gold/90"
                data-testid="button-upgrade-ai-chat"
              >
                Upgrade Now
              </Button>
            </div>
          ) : (
            <div className="flex space-x-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={
                  isGold 
                    ? "Ask me anything about fantasy football..." 
                    : "Ask your fantasy question (10 per day)..."
                }
                className="flex-1 bg-oracle-dark/50 border-oracle-gold/30 text-oracle-light placeholder:text-yellow-400"
                disabled={chatMutation.isPending || isTyping}
                data-testid="input-ai-chat"
              />
              <Button
                onClick={handleSendMessage}
                disabled={chatMutation.isPending || isTyping || !input.trim()}
                className="bg-oracle-gold text-oracle-dark hover:bg-oracle-gold/90"
                data-testid="button-send-message"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          )}
          
          {isPremium && (
            <div className="mt-2 text-xs text-yellow-400 text-center">
              {isGold ? "Unlimited AI questions" : "10 questions per day remaining"}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}