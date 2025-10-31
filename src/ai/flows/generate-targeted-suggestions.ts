'use server';

/**
 * @fileOverview An AI agent for generating targeted suggestions based on user feedback.
 *
 * - generateTargetedSuggestions - A function that generates targeted suggestions.
 * - TargetedSuggestionsInput - The input type for the generateTargetedSuggestions function.
 * - TargetedSuggestionsOutput - The return type for the generateTargetedSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TargetedSuggestionsInputSchema = z.object({
  feedback: z
    .string()
    .describe('The user feedback, including the negative answer and any free-form text.'),
});
export type TargetedSuggestionsInput = z.infer<typeof TargetedSuggestionsInputSchema>;

const TargetedSuggestionsOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe('A list of targeted suggestions for improvement based on the feedback.'),
});
export type TargetedSuggestionsOutput = z.infer<typeof TargetedSuggestionsOutputSchema>;

export async function generateTargetedSuggestions(
  input: TargetedSuggestionsInput
): Promise<TargetedSuggestionsOutput> {
  return generateTargetedSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'targetedSuggestionsPrompt',
  input: {schema: TargetedSuggestionsInputSchema},
  output: {schema: TargetedSuggestionsOutputSchema},
  prompt: `You are an AI assistant designed to provide targeted and specific suggestions based on user feedback.

  The user has provided the following feedback, which includes a negative answer to a survey question and optional free-form text:
  {{feedback}}

  Based on this feedback, generate a list of targeted suggestions that the company can directly address to improve job satisfaction. Focus on providing actionable and specific recommendations.

  Output the suggestions as a JSON array of strings.
  `,
});

const generateTargetedSuggestionsFlow = ai.defineFlow(
  {
    name: 'generateTargetedSuggestionsFlow',
    inputSchema: TargetedSuggestionsInputSchema,
    outputSchema: TargetedSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
