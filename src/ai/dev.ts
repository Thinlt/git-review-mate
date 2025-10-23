import { config } from 'dotenv';
config();

import '@/ai/flows/merge-request-recommendations.ts';
import '@/ai/flows/automated-code-review.ts';