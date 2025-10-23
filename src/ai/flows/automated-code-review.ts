'use server';

/**
 * @fileOverview A code review AI agent that reviews code changes in a merge request using Gemini.
 *
 * - reviewCodeChanges - A function that handles the code review process.
 * - ReviewCodeChangesInput - The input type for the reviewCodeChanges function.
 * - ReviewCodeChangesOutput - The return type for the reviewCodeChanges function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ReviewCodeChangesInputSchema = z.object({
  projectType: z
    .string()
    .describe('The project type (e.g., PHP, Javascript/Typescript).'),
  codeChanges: z.string().describe('The code changes in the merge request.'),
});
export type ReviewCodeChangesInput = z.infer<typeof ReviewCodeChangesInputSchema>;

const ReviewCodeChangesOutputSchema = z.object({
  reviewResult: z.string().describe('The code review result and recommendations.'),
  isApproved: z.boolean().describe('Whether the code changes are approved or not.'),
});
export type ReviewCodeChangesOutput = z.infer<typeof ReviewCodeChangesOutputSchema>;

export async function reviewCodeChanges(input: ReviewCodeChangesInput): Promise<ReviewCodeChangesOutput> {
  return reviewCodeChangesFlow(input);
}

const reviewCodeChangesPrompt = ai.definePrompt({
  name: 'reviewCodeChangesPrompt',
  input: {schema: ReviewCodeChangesInputSchema},
  output: {schema: ReviewCodeChangesOutputSchema},
  prompt: `You are an expert code reviewer. Review the following code changes for a project of type {{{projectType}}}.\n\nCode Changes:\n{{{codeChanges}}}\n\nProvide a detailed review result, including potential issues and recommendations. Also, determine if the code changes are approved based on coding standards, security best practices, and overall code quality. If the code changes are approved set isApproved to true, otherwise false. Focus on identifying bugs, security vulnerabilities, and code style issues. Suggest improvements and best practices.\n\nYour review must be very accurate and thorough. Include code examples where necessary. Your review should be detailed enough to be actionable. The isApproved boolean must accurately reflect the quality of the code.\n\nEnsure that the reviewResult and isApproved fields are properly set.`,
});

const reviewCodeChangesFlow = ai.defineFlow(
  {
    name: 'reviewCodeChangesFlow',
    inputSchema: ReviewCodeChangesInputSchema,
    outputSchema: ReviewCodeChangesOutputSchema,
  },
  async input => {
    const {output} = await reviewCodeChangesPrompt(input);
    return output!;
  }
);
