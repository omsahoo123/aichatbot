import { config } from 'dotenv';
config();

import '@/ai/flows/triage-and-risk-assessment.ts';
import '@/ai/flows/summarize-chatbot-conversation.ts';
import '@/ai/flows/guide-symptom-assessment.ts';