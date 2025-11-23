import { config } from 'dotenv';
config();

import '@/ai/flows/generate-marketing-offers.ts';
import '@/ai/flows/generate-offline-marketing-text.ts';
import '@/ai/flows/suggest-competitive-pricing.ts';
import '@/ai/flows/suggest-messaging-for-customer-segments.ts';
import '@/ai/flows/voice-to-marketing-text.ts';
import '@/ai/flows/suggest-customer-messaging.ts';
import '@/ai/flows/convert-to-marketing-campaign.ts';
import '@/ai/flows/generate-social-post-image.ts';
import '@/ai/flows/generate-social-post-text.ts';
import '@/ai/flows/generate-auto-reply.ts';
