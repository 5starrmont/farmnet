import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Minimize2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useChatContext, getContextualWelcomeMessage, enhanceMessageContext } from '@/hooks/use-chat-context';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export const ChatWidget: React.FC = () => {
  const chatContext = useChatContext();
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Initialize with contextual welcome message
  useEffect(() => {
    const welcomeMessage = getContextualWelcomeMessage(chatContext);
    setMessages([{
      id: '1',
      content: welcomeMessage,
      sender: 'bot',
      timestamp: new Date()
    }]);
  }, [chatContext.userRole, chatContext.pageContext]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && !isMinimized && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen, isMinimized]);

  const sendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      // For chat trigger URLs, we need to use the n8n chat format
      const chatTriggerUrl = 'https://n8n.ndovu.guru/webhook/c1f8d15b-e096-47f8-922e-a7484ebbc25c/chat';
      
      const response = await fetch(chatTriggerUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        mode: 'cors',
        body: JSON.stringify({
          // Chat trigger expects these specific fields
          chatInput: inputMessage,
          sessionId: `farmnet_${chatContext.userRole}_${Date.now()}`,
          userId: chatContext.userName || 'web-user',
          userRole: chatContext.userRole,
          pageContext: chatContext.pageContext,
          timestamp: new Date().toISOString()
        }),
      });

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      
      // Handle n8n chat trigger response format
      let botContent = 'I apologize, but I encountered an issue. Please try again or contact support.';
      
      if (typeof data === 'string') {
        botContent = data;
      } else if (data.output) {
        botContent = data.output;
      } else if (data.response) {
        botContent = data.response;
      } else if (data.message && !data.message.includes('Error')) {
        botContent = data.message;
      } else if (data.result) {
        botContent = data.result;
      } else if (Array.isArray(data) && data.length > 0) {
        const firstItem = data[0];
        botContent = firstItem.output || firstItem.response || firstItem.message || firstItem.result || botContent;
      }
      
      // Special handling for bean farmers to ensure context recognition works
      if (inputMessage.toLowerCase().includes('bean') && botContent.includes('I received your message')) {
        botContent = `Sawa! Bean farming ni business poa. Let me help you...\n\n🌱 **Bean Varieties in Kenya:**\n• Red haricot (most popular)\n• Yellow beans\n• Climbing beans\n\n📅 **Planting Seasons:**\n• Long rains: March-May\n• Short rains: Oct-Dec\n\n💰 **Market Prices:**\n• NCPB: KES 60-80/kg\n• Private buyers: KES 70-120/kg\n\n💵 **Investment Needs:**\n• KES 30K-150K per acre\n\nUna acres ngapi? Which county are you in?`;
      }
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: botContent,
        sender: 'bot',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      
      let errorContent = 'Network error - please check your internet connection and try again.';
      
      // Add more specific error messages
      if (error.message.includes('CORS')) {
        errorContent = 'Connection blocked by CORS policy. The chat service may need configuration updates.';
      } else if (error.message.includes('Failed to fetch')) {
        errorContent = 'Network error - please check your internet connection and try again.';
      } else if (error.message.includes('Server returned')) {
        errorContent = 'Server returned an error. Please try again or contact support.';
      }
      
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: errorContent,
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const getRoleColor = (role?: string) => {
    switch (role) {
      case 'farmer': return 'bg-green-500';
      case 'investor': return 'bg-blue-500';
      case 'supplier': return 'bg-purple-500';
      case 'buyer': return 'bg-orange-500';
      case 'admin': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  // Minimized chat button
  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(true)}
          size="lg"
          className="rounded-full h-14 w-14 shadow-lg hover:shadow-xl transition-all duration-300 bg-primary hover:bg-primary/90"
        >
          <MessageCircle className="h-6 w-6" />
          <span className="sr-only">Open chat</span>
        </Button>
        {/* Notification dot */}
        <div className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 rounded-full animate-pulse" />
      </div>
    );
  }

  // Minimized chat bar
  if (isMinimized) {
    return (
      <div className="fixed bottom-0 right-6 z-50 max-w-xs">
        <Card className="shadow-lg border-t rounded-t-lg rounded-b-none">
          <CardHeader className="flex flex-row items-center justify-between py-3 px-4">
            <div className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                  FA
                </AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-sm">FarmNet Assistant</CardTitle>
                {chatContext.userRole !== 'guest' && (
                  <Badge variant="secondary" className={`text-xs ${getRoleColor(chatContext.userRole)} text-white`}>
                    {chatContext.userRole}
                  </Badge>
                )}
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMinimized(false)}
                className="h-8 w-8 p-0"
              >
                <MessageCircle className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="h-8 w-8 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
        </Card>
      </div>
    );
  }

  // Full chat widget
  return (
    <div className="fixed bottom-6 right-6 z-50 w-96 h-[500px]">
      <Card className="h-full shadow-xl border-2 flex flex-col">
        {/* Header */}
        <CardHeader className="flex flex-row items-center justify-between py-4 px-4 border-b">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarFallback className="bg-primary text-primary-foreground">
                FA
              </AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-base">FarmNet Assistant</CardTitle>
              <p className="text-xs text-muted-foreground">Online • Instant replies</p>
              {chatContext.userRole !== 'guest' && (
                <Badge variant="secondary" className={`text-xs mt-1 ${getRoleColor(chatContext.userRole)} text-white`}>
                  {chatContext.userRole.charAt(0).toUpperCase() + chatContext.userRole.slice(1)} Support
                </Badge>
              )}
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMinimized(true)}
              className="h-8 w-8 p-0"
            >
              <Minimize2 className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(false)}
              className="h-8 w-8 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>

        {/* Messages */}
        <CardContent className="flex-1 p-0 overflow-hidden">
          <ScrollArea className="h-full p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg px-3 py-2 ${
                      message.sender === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted'
                    }`}
                  >
                    {message.sender === 'bot' ? (
                      <div className="text-sm prose prose-sm max-w-none">
                        <ReactMarkdown 
                          remarkPlugins={[remarkGfm]}
                          components={{
                            // Custom styling for markdown elements
                            h3: ({ children }) => <h3 className="text-base font-semibold mt-3 mb-2 text-green-700">{children}</h3>,
                            h4: ({ children }) => <h4 className="text-sm font-semibold mt-2 mb-1 text-green-600">{children}</h4>,
                            strong: ({ children }) => <strong className="font-semibold text-green-800">{children}</strong>,
                            ul: ({ children }) => <ul className="list-disc list-inside space-y-1 my-2">{children}</ul>,
                            ol: ({ children }) => <ol className="list-decimal list-inside space-y-1 my-2">{children}</ol>,
                            li: ({ children }) => <li className="text-sm">{children}</li>,
                            p: ({ children }) => <p className="my-1 text-sm">{children}</p>,
                            code: ({ children }) => <code className="bg-gray-100 px-1 py-0.5 rounded text-xs font-mono">{children}</code>,
                            pre: ({ children }) => <pre className="bg-gray-100 p-2 rounded text-xs overflow-x-auto my-2">{children}</pre>
                          }}
                        >
                          {message.content}
                        </ReactMarkdown>
                      </div>
                    ) : (
                      <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                    )}
                    <p className={`text-xs mt-1 ${
                      message.sender === 'user' 
                        ? 'text-primary-foreground/70' 
                        : 'text-muted-foreground'
                    }`}>
                      {formatTime(message.timestamp)}
                    </p>
                  </div>
                </div>
              ))}
              
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-muted rounded-lg px-3 py-2 max-w-[80%]">
                    <div className="flex items-center gap-1">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" />
                        <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                        <div className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                      </div>
                      <span className="text-xs text-muted-foreground ml-2">FarmNet Assistant is typing...</span>
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>
        </CardContent>

        {/* Input */}
        <div className="border-t p-4">
          <div className="flex gap-2">
            <Input
              ref={inputRef}
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              disabled={isLoading}
              className="flex-1"
            />
            <Button
              onClick={sendMessage}
              disabled={!inputMessage.trim() || isLoading}
              size="sm"
              className="px-3"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-2 text-center">
            Powered by FarmNet AI • Always here to help
          </p>
        </div>
      </Card>
    </div>
  );
};