'use client';

import { useState, useRef, useEffect, useTransition } from 'react';
import { guideSymptomAssessment } from '@/ai/flows/guide-symptom-assessment';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { Bot, Loader2, Send, User } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type Message = {
  role: 'user' | 'assistant';
  content: string;
};

export function SymptomCheckerClient() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Hello! I'm your AI Health Assistant. How are you feeling today? Please describe your symptoms.",
    },
  ]);
  const [input, setInput] = useState('');
  const [isPending, startTransition] = useTransition();
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isPending) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    startTransition(async () => {
      try {
        const fullConversation = [...messages, userMessage]
          .map((m) => `${m.role}: ${m.content}`)
          .join('\n');

        const result = await guideSymptomAssessment({
          symptoms: fullConversation,
        });

        let aiResponse = result.nextQuestion;
        if (result.suggestedDiagnosis) {
          aiResponse += `\n\n**Potential Diagnosis:** ${result.suggestedDiagnosis}`;
        }
        if (result.suggestedMedicines) {
          aiResponse += `\n\n**Suggested Medicines:** ${result.suggestedMedicines}`;
        }
        if (result.homeRemedies) {
          aiResponse += `\n\n**Home Remedies:** ${result.homeRemedies}`;
        }
        if (result.urgencyAdvice) {
          aiResponse += `\n\n**Advice:** ${result.urgencyAdvice}`;
        }

        const assistantMessage: Message = { role: 'assistant', content: aiResponse };
        setMessages((prev) => [...prev, assistantMessage]);
      } catch (error) {
        toast({
          variant: 'destructive',
          title: 'An error occurred',
          description: 'Failed to get a response. Please try again.',
        });
        // Restore user input on error
        setInput(userMessage.content);
        setMessages((prev) => prev.slice(0, -1));
      }
    });
  };

  return (
    <div className="flex h-[calc(100vh-10rem)] flex-col">
      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="space-y-6">
          {messages.map((message, index) => (
            <div
              key={index}
              className={cn(
                'flex items-start gap-4',
                message.role === 'user' ? 'justify-end' : ''
              )}
            >
              {message.role === 'assistant' && (
                <Avatar className="h-8 w-8">
                  <AvatarFallback>
                    <Bot />
                  </AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  'max-w-md rounded-lg p-3 shadow-sm',
                  message.role === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-card'
                )}
              >
                <p className="whitespace-pre-wrap text-sm">{message.content}</p>
              </div>
              {message.role === 'user' && (
                <Avatar className="h-8 w-8">
                  <AvatarFallback>
                    <User />
                  </AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          {isPending && (
            <div className="flex items-start gap-4">
              <Avatar className="h-8 w-8">
                <AvatarFallback>
                  <Bot />
                </AvatarFallback>
              </Avatar>
              <div className="max-w-md rounded-lg bg-card p-3 shadow-sm">
                <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
              </div>
            </div>
          )}
        </div>
      </ScrollArea>
      <div className="border-t bg-card p-4">
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            autoComplete="off"
            disabled={isPending}
          />
          <Button type="submit" size="icon" disabled={!input.trim() || isPending}>
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}
