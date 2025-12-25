'use client';

import { useState, useRef, useEffect, useTransition } from 'react';
import { guideSymptomAssessment } from '@/ai/flows/guide-symptom-assessment';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { Bot, Languages, Loader2, Send, User } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type Message = {
  role: 'user' | 'assistant';
  content: string;
  options?: string[];
};

const indianLanguages = [
  { value: 'en', label: 'English' },
  { value: 'hi', label: 'Hindi (हिन्दी)' },
  { value: 'bn', label: 'Bengali (বাংলা)' },
  { value: 'te', label: 'Telugu (తెలుగు)' },
  { value: 'mr', label: 'Marathi (मराठी)' },
  { value: 'ta', label: 'Tamil (தமிழ்)' },
  { value: 'gu', label: 'Gujarati (ગુજરાતી)' },
  { value: 'kn', label: 'Kannada (ಕನ್ನಡ)' },
  { value: 'ml', label: 'Malayalam (മലയാളം)' },
  { value: 'pa', label: 'Punjabi (ਪੰਜਾਬੀ)' },
];

export function SymptomCheckerClient() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content:
        "Hello! I'm your AI Health Assistant. What is your primary symptom today?",
    },
  ]);
  const [input, setInput] = useState('');
  const [language, setLanguage] = useState('en');
  const [isPending, startTransition] = useTransition();
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const latestMessageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (latestMessageRef.current) {
      latestMessageRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleSend = (messageContent: string) => {
    if (!messageContent.trim() || isPending) return;

    const userMessage: Message = { role: 'user', content: messageContent };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    startTransition(async () => {
      try {
        const conversationHistory = [...messages, userMessage]
          .map((m) => `${m.role}: ${m.content}`)
          .join('\n');

        const result = await guideSymptomAssessment({
          symptoms: messageContent,
          conversationHistory: conversationHistory,
          language: indianLanguages.find(l => l.value === language)?.label.split(' ')[0] || 'English',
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

        const assistantMessage: Message = {
          role: 'assistant',
          content: aiResponse,
          options: result.options,
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } catch (error) {
        toast({
          variant: 'destructive',
          title: 'An error occurred',
          description: 'Failed to get a response. Please try again.',
        });
        // Restore user input on error and remove the user's last message
        setMessages((prev) => prev.slice(0, -1));
      }
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    handleSend(input);
  };

  const handleOptionClick = (option: string) => {
    handleSend(option);
  };

  const handleLanguageChange = (value: string) => {
    setLanguage(value);
     setMessages([
      {
        role: 'assistant',
        content:
          "Hello! I'm your AI Health Assistant. What is your primary symptom today?",
      },
    ]);
  };

  const hasOptions =
    messages[messages.length - 1]?.options?.length > 0 &&
    messages[messages.length - 1].role === 'assistant';

  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col">
       <header className="flex items-center justify-between border-b bg-card p-4">
        <div className="flex items-center gap-2">
          <Bot className="h-6 w-6 text-primary" />
          <h1 className="text-xl font-bold tracking-tight">
            AI Symptom Checker
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <Languages className="h-5 w-5 text-muted-foreground" />
          <Select value={language} onValueChange={handleLanguageChange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Language" />
            </SelectTrigger>
            <SelectContent>
              {indianLanguages.map((lang) => (
                <SelectItem key={lang.value} value={lang.value}>
                  {lang.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </header>
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-6">
          {messages.map((message, index) => (
            <div
              key={index}
              ref={index === messages.length - 1 ? latestMessageRef : null}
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
                <p
                  className="whitespace-pre-wrap text-sm"
                  dangerouslySetInnerHTML={{
                    __html: message.content.replace(
                      /\*\*(.*?)\*\*/g,
                      '<strong>$1</strong>'
                    ),
                  }}
                ></p>
                {message.role === 'assistant' && message.options && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {message.options.map((option, i) => (
                      <Button
                        key={i}
                        variant="outline"
                        size="sm"
                        onClick={() => handleOptionClick(option)}
                        disabled={
                          isPending || (hasOptions && index < messages.length - 1)
                        }
                      >
                        {option}
                      </Button>
                    ))}
                  </div>
                )}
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
            <div className="flex items-start gap-4" ref={latestMessageRef}>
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
            placeholder={
              hasOptions ? 'Select an option above' : 'Type your message...'
            }
            autoComplete="off"
            disabled={isPending || hasOptions}
          />
          <Button
            type="submit"
            size="icon"
            disabled={!input.trim() || isPending || hasOptions}
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}
