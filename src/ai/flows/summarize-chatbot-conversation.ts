'use server';

/**
 * @fileOverview Summarizes chatbot conversations for clinicians.
 *
 * - summarizeChatbotConversation - A function that summarizes chatbot conversations.
 * - SummarizeChatbotConversationInput - The input type for the summarizeChatbotConversation function.
 * - SummarizeChatbotConversationOutput - The return type for the summarizeChatbotConversation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeChatbotConversationInputSchema = z.object({
  conversationText: z
    .string()
    .describe('The complete text of the chatbot conversation to summarize.'),
});
export type SummarizeChatbotConversationInput = z.infer<typeof SummarizeChatbotConversationInputSchema>;

const SummarizeChatbotConversationOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the chatbot conversation.'),
});
export type SummarizeChatbotConversationOutput = z.infer<typeof SummarizeChatbotConversationOutputSchema>;

export async function summarizeChatbotConversation(
  input: SummarizeChatbotConversationInput
): Promise<SummarizeChatbotConversationOutput> {
  return summarizeChatbotConversationFlow(input);
}

const summarizeChatbotConversationPrompt = ai.definePrompt({
  name: 'summarizeChatbotConversationPrompt',
  input: {schema: SummarizeChatbotConversationInputSchema},
  output: {schema: SummarizeChatbotConversationOutputSchema},
  prompt: `You are an AI assistant helping clinicians quickly understand patient concerns.

  Please summarize the following chatbot conversation, highlighting the patient's symptoms,
  chief complaints, and any relevant medical history mentioned. The summary should be concise
  and easy to understand for a medical professional.

  Conversation:
  {{conversationText}}`,
});

const summarizeChatbotConversationFlow = ai.defineFlow(
  {
    name: 'summarizeChatbotConversationFlow',
    inputSchema: SummarizeChatbotConversationInputSchema,
    outputSchema: SummarizeChatbotConversationOutputSchema,
  },
  async input => {
    const {output} = await summarizeChatbotConversationPrompt(input);
    return output!;
  }
);
