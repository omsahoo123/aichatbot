'use client';

import { useState, useTransition } from 'react';
import { summarizeChatbotConversation } from '@/ai/flows/summarize-chatbot-conversation';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { Patient } from '@/lib/types';

interface ConversationSummaryProps {
  selectedPatient: Patient | null;
}

export function ConversationSummary({ selectedPatient }: ConversationSummaryProps) {
  const [summary, setSummary] = useState('');
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleSummarize = () => {
    if (!selectedPatient) return;

    startTransition(async () => {
      setSummary('');
      const result = await summarizeChatbotConversation({
        conversationText: selectedPatient.conversation,
      });

      if (result.summary) {
        setSummary(result.summary);
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Failed to generate summary.',
        });
      }
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Conversation Summary</CardTitle>
        <CardDescription>
          Generate a clinical summary of a patient's chatbot interaction.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="conversation">Patient Conversation</Label>
          <Textarea
            id="conversation"
            readOnly
            value={
              selectedPatient
                ? selectedPatient.conversation
                : 'Select a patient to view their conversation.'
            }
            className="mt-1 h-32"
          />
        </div>
        <div>
          <Label htmlFor="summary">AI Generated Summary</Label>
          <Textarea
            id="summary"
            readOnly
            value={summary || 'Click "Generate Summary" to see the AI-powered summary.'}
            className="mt-1 h-32 bg-secondary"
            placeholder="Summary will appear here..."
          />
        </div>
      </CardContent>
      <CardFooter>
        <Button
          onClick={handleSummarize}
          disabled={!selectedPatient || isPending}
        >
          {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Generate Summary
        </Button>
      </CardFooter>
    </Card>
  );
}
