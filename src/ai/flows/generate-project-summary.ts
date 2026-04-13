'use server';
/**
 * @fileOverview A Genkit flow for generating concise and impactful summaries of project achievements.
 *
 * - generateProjectSummary - A function that handles the project summary generation process.
 * - GenerateProjectSummaryInput - The input type for the generateProjectSummary function.
 * - GenerateProjectSummaryOutput - The return type for the generateProjectSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProjectSummaryInputSchema = z.object({
  projectName: z.string().describe('The name of the project.'),
  description: z
    .string()
    .describe('A detailed description of the project.'),
  techStack: z
    .array(z.string())
    .describe('A list of technologies used in the project.'),
  keyAchievements: z
    .array(z.string())
    .describe('A list of key achievements and outcomes of the project.'),
});
export type GenerateProjectSummaryInput = z.infer<
  typeof GenerateProjectSummaryInputSchema
>;

const GenerateProjectSummaryOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A concise, impactful summary of the project achievements, suitable for recruiters.'
    ),
});
export type GenerateProjectSummaryOutput = z.infer<
  typeof GenerateProjectSummaryOutputSchema
>;

const generateProjectSummaryPrompt = ai.definePrompt({
  name: 'generateProjectSummaryPrompt',
  input: {schema: GenerateProjectSummaryInputSchema},
  output: {schema: GenerateProjectSummaryOutputSchema},
  prompt: `You are an expert career consultant specializing in crafting compelling project summaries for Machine Learning Engineers.
Your goal is to create a concise and impactful summary for a project that highlights key achievements and demonstrates NLP/ML skills, suitable for a recruiter.

Project Name: {{{projectName}}}
Project Description: {{{description}}}
Tech Stack: {{#each techStack}}- {{{this}}}
{{/each}}
Key Achievements: {{#each keyAchievements}}- {{{this}}}
{{/each}}

Based on the information above, generate a professional, achievement-focused summary of this project.
The summary should be 2-3 sentences long, emphasize quantifiable results if available, and clearly showcase the practical application of AI/ML skills.`,
});

const generateProjectSummaryFlow = ai.defineFlow(
  {
    name: 'generateProjectSummaryFlow',
    inputSchema: GenerateProjectSummaryInputSchema,
    outputSchema: GenerateProjectSummaryOutputSchema,
  },
  async input => {
    const {output} = await generateProjectSummaryPrompt(input);
    return output!;
  }
);

export async function generateProjectSummary(
  input: GenerateProjectSummaryInput
): Promise<GenerateProjectSummaryOutput> {
  return generateProjectSummaryFlow(input);
}
