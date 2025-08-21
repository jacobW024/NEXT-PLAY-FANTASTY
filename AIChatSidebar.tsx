import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare, X, Send, Bot, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

export function AIChatSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi! I'm The Next Play Chat Assistant. Ask me anything about fantasy football - player advice, start/sit decisions, injury updates, or where you'd like to navigate!",
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    // Handle navigation requests
    const lowerInput = inputValue.toLowerCase();
    if (lowerInput.includes('prediction') || lowerInput.includes('predict')) {
      setLocation('/predictions');
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: "Taking you to the Predictions page now!",
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsLoading(false);
      return;
    }
    
    if (lowerInput.includes('player') || lowerInput.includes('roster')) {
      setLocation('/players');
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: "Navigating to the Players page!",
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsLoading(false);
      return;
    }
    
    if (lowerInput.includes('news') || lowerInput.includes('update')) {
      setLocation('/news');
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: "Let me show you the latest news!",
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsLoading(false);
      return;
    }

    if (lowerInput.includes('draft')) {
      setLocation('/draft');
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: "Opening the Draft Assistant for you!",
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsLoading(false);
      return;
    }

    if (lowerInput.includes('watch') || lowerInput.includes('track')) {
      setLocation('/watchlist');
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: "Let's check your Watchlist!",
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsLoading(false);
      return;
    }

    if (lowerInput.includes('stream') || lowerInput.includes('live') || lowerInput.includes('game')) {
      setLocation('/streaming');
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: "Taking you to the Live Streaming Hub!",
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsLoading(false);
      return;
    }

    if (lowerInput.includes('pricing') || lowerInput.includes('upgrade') || lowerInput.includes('subscription')) {
      setLocation('/pricing');
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: "Let me show you our pricing plans!",
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsLoading(false);
      return;
    }

    // Try AI chat API for other questions
    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: inputValue,
          context: "fantasy_football"
        })
      });

      if (!response.ok) {
        throw new Error('Failed to get AI response');
      }

      const data = await response.json();
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: data.response || "I can help you navigate to different sections or answer fantasy football questions. Try asking about predictions, players, news, draft, or streaming!",
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
    } catch (error) {
      const fallbackResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: "I can help you navigate! Try: 'Show me predictions', 'Take me to players', 'Open draft assistant', 'Check news', or 'Show streaming'.",
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, fallbackResponse]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed right-6 bottom-6 z-50 bg-yellow-400 text-black p-4 rounded-full shadow-lg hover:bg-yellow-300 transition-all duration-300 hover:scale-110"
        data-testid="chat-toggle"
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}
      </button>

      {/* Chat Sidebar */}
      <div className={`fixed right-0 top-0 h-full w-96 bg-black/95 border-l-2 border-yellow-400/50 transform transition-transform duration-300 z-40 ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <Card className="h-full bg-transparent border-0">
          <CardHeader className="bg-gradient-to-r from-yellow-400/20 to-blue-500/20 border-b border-yellow-400/30">
            <CardTitle className="flex items-center justify-between text-yellow-400">
              <div className="flex items-center gap-2">
                <Bot className="h-5 w-5" />
                <span className="font-bold">The Next Play Chat</span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                className="text-yellow-400 hover:text-yellow-300"
              >
                <X className="h-4 w-4" />
              </Button>
            </CardTitle>
          </CardHeader>
          
          <CardContent className="flex flex-col h-[calc(100%-5rem)] p-4">
            <ScrollArea className="flex-1 pr-4 mb-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`flex items-start gap-2 max-w-[80%] ${
                      message.sender === 'user' ? 'flex-row-reverse' : ''
                    }`}>
                      <div className={`p-2 rounded-full ${
                        message.sender === 'user' ? 'bg-blue-500' : 'bg-yellow-400'
                      }`}>
                        {message.sender === 'user' ? 
                          <User className="h-4 w-4 text-white" /> : 
                          <Bot className="h-4 w-4 text-black" />
                        }
                      </div>
                      <div className={`p-3 rounded-lg ${
                        message.sender === 'user' 
                          ? 'bg-blue-500/20 text-white' 
                          : 'bg-yellow-400/10 text-yellow-400'
                      }`}>
                        <p className="text-sm">{message.text}</p>
                        <p className="text-xs text-yellow-400 mt-1">
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-full bg-yellow-400">
                        <Bot className="h-4 w-4 text-black" />
                      </div>
                      <div className="bg-yellow-400/10 p-3 rounded-lg">
                        <div className="flex gap-1">
                          <span className="w-2 h-2 bg-yellow-400 rounded-full animate-bounce"></span>
                          <span className="w-2 h-2 bg-yellow-400 rounded-full animate-bounce delay-100"></span>
                          <span className="w-2 h-2 bg-yellow-400 rounded-full animate-bounce delay-200"></span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>

            <div className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask me anything or say where to go..."
                className="flex-1 bg-gray-900/50 border-yellow-400/30 text-white placeholder:text-yellow-400"
                disabled={isLoading}
              />
              <Button
                onClick={handleSend}
                disabled={isLoading || !inputValue.trim()}
                className="bg-yellow-400 text-black hover:bg-yellow-300"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>

            <div className="mt-3 p-2 bg-yellow-400/10 rounded-lg">
              <p className="text-xs text-yellow-400">
                Quick commands: "Show predictions", "Go to draft", "Check players", "Latest news"
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}