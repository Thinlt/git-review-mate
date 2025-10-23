'use server';

/**
 * @fileOverview Provides specific recommendations on what needs to be changed in a merge request using Gemini.
 *
 * - getMergeRequestRecommendations - A function that takes the diff of a merge request and project type, and returns recommendations for changes.
 * - MergeRequestRecommendationsInput - The input type for the getMergeRequestRecommendations function.
 * - MergeRequestRecommendationsOutput - The return type for the getMergeRequestRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MergeRequestRecommendationsInputSchema = z.object({
  diff: z.string().describe('The diff of the merge request.'),
  projectType: z.enum(['PHP', 'Javascript/Typescript']).describe('The type of project.'),
});
export type MergeRequestRecommendationsInput = z.infer<typeof MergeRequestRecommendationsInputSchema>;

const MergeRequestRecommendationsOutputSchema = z.object({
  recommendations: z.string().describe('Specific recommendations on what needs to be changed in the merge request.'),
});
export type MergeRequestRecommendationsOutput = z.infer<typeof MergeRequestRecommendationsOutputSchema>;

export async function getMergeRequestRecommendations(
  input: MergeRequestRecommendationsInput
): Promise<MergeRequestRecommendationsOutput> {
  return mergeRequestRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'mergeRequestRecommendationsPrompt',
  input: {schema: MergeRequestRecommendationsInputSchema},
  output: {schema: MergeRequestRecommendationsOutputSchema},
  prompt: `You are a code review assistant. You will be provided with the diff of a merge request and the project type.
Your task is to provide specific recommendations on what needs to be changed in the merge request.

Diff:
{{diff}}

Project Type:
{{projectType}}

Recommendations:`,
});

const mergeRequestRecommendationsFlow = ai.defineFlow(
  {
    name: 'mergeRequestRecommendationsFlow',
    inputSchema: MergeRequestRecommendationsInputSchema,
    outputSchema: MergeRequestRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
