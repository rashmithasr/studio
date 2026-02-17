'use server';
/**
 * @fileOverview This file implements a Genkit flow for generating comprehensive election reports.
 * It summarizes voting trends, participation rates, and highlights potential anomalies from election data.
 *
 * - generateElectionReport - A function that handles the election report generation process.
 * - GenerateElectionReportInput - The input type for the generateElectionReport function.
 * - GenerateElectionReportOutput - The return type for the generateElectionReport function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Input Schema for the election report generation
const GenerateElectionReportInputSchema = z.object({
  electionTitle: z.string().describe('The title of the election.'),
  totalRegisteredVoters: z.number().int().min(0).describe('The total number of registered voters.'),
  totalVotesCast: z.number().int().min(0).describe('The total number of votes cast.'),
  participationRate: z.number().min(0).max(100).describe('The percentage of registered voters who cast a vote.'),
  candidates: z.array(z.object({
    name: z.string().describe('The name of the candidate.'),
    position: z.string().describe('The position the candidate ran for.'),
    voteCount: z.number().int().min(0).describe('The number of votes received by the candidate.'),
  })).describe('A list of candidates with their positions and vote counts.'),
  votingTrendsSummary: z.string().describe('A summary of voting trends, such as peak voting times, distribution across different periods, or demographic insights if available.'),
  anomalies: z.array(z.string()).describe('A list of detected anomalies or suspicious activities during the election, if any.'),
  startDate: z.string().describe('The start date and time of the election in ISO format (e.g., "YYYY-MM-DDTHH:mm:ssZ").'),
  endDate: z.string().describe('The end date and time of the election in ISO format (e.g., "YYYY-MM-DDTHH:mm:ssZ").'),
});
export type GenerateElectionReportInput = z.infer<typeof GenerateElectionReportInputSchema>;

// Output Schema for the election report generation
const GenerateElectionReportOutputSchema = z.object({
  reportContent: z.string().describe('The comprehensive election report as a markdown formatted string.'),
});
export type GenerateElectionReportOutput = z.infer<typeof GenerateElectionReportOutputSchema>;

// Wrapper function to be called from Next.js
export async function generateElectionReport(input: GenerateElectionReportInput): Promise<GenerateElectionReportOutput> {
  return generateElectionReportFlow(input);
}

// Define the prompt for the election report
const electionReportPrompt = ai.definePrompt({
  name: 'electionReportPrompt',
  input: { schema: GenerateElectionReportInputSchema },
  output: { schema: GenerateElectionReportOutputSchema },
  prompt: `You are an expert election analyst. Your task is to generate a comprehensive and professional election report based on the provided data.
The report should be well-structured with clear headings and markdown formatting.

Include the following sections:
1.  **Election Overview**: Summarize the key details of the election.
2.  **Participation Analysis**: Discuss voter turnout and participation rates.
3.  **Candidate Performance**: Detail the vote counts for each candidate and their positions.
4.  **Voting Trends**: Analyze the provided voting trends summary.
5.  **Anomalies and Integrity**: Report on any detected anomalies and provide a statement on the election's integrity.
6.  **Conclusion**: A brief concluding statement.

---
**Election Data:**

*   **Election Title**: {{{electionTitle}}}
*   **Election Period**: From {{{startDate}}} to {{{endDate}}}
*   **Total Registered Voters**: {{{totalRegisteredVoters}}}
*   **Total Votes Cast**: {{{totalVotesCast}}}
*   **Participation Rate**: {{{participationRate}}}%

*   **Candidates and Vote Counts:**
    {{#if candidates}}
    {{#each candidates}}
    -   **{{name}}** (Position: {{{position}}}): {{voteCount}} votes
    {{/each}}
    {{else}}
    -   No candidate data available.
    {{/if}}

*   **Voting Trends Summary**:
    {{{votingTrendsSummary}}}

*   **Detected Anomalies**:
    {{#if anomalies}}
    {{#each anomalies}}
    -   {{{this}}}
    {{/each}}
    {{else}}
    -   No significant anomalies detected.
    {{/if}}
---

Generate the comprehensive election report in markdown format.`,
});

// Define the Genkit flow
const generateElectionReportFlow = ai.defineFlow(
  {
    name: 'generateElectionReportFlow',
    inputSchema: GenerateElectionReportInputSchema,
    outputSchema: GenerateElectionReportOutputSchema,
  },
  async (input) => {
    const { output } = await electionReportPrompt(input);
    return output!;
  }
);
