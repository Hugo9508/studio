'use server';

/**
 * @fileOverview Predicts future income and expenses to anticipate cash flow gaps.
 *
 * - predictCashFlow - A function that handles the cash flow prediction process.
 * - PredictCashFlowInput - The input type for the predictCashFlow function.
 * - PredictCashFlowOutput - The return type for the predictCashFlow function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictCashFlowInputSchema = z.object({
  pastIncome: z.string().describe('The past income data as a comma-separated list of numbers.'),
  pastExpenses: z.string().describe('The past expenses data as a comma-separated list of numbers.'),
  predictionHorizon: z.number().describe('The number of months to predict into the future.'),
});
export type PredictCashFlowInput = z.infer<typeof PredictCashFlowInputSchema>;

const PredictCashFlowOutputSchema = z.object({
  predictedIncome: z.array(z.number()).describe('The predicted income for the next n months.'),
  predictedExpenses: z.array(z.number()).describe('The predicted expenses for the next n months.'),
  cashFlowGap: z.array(z.number()).describe('The predicted cash flow gap for the next n months.'),
});
export type PredictCashFlowOutput = z.infer<typeof PredictCashFlowOutputSchema>;

export async function predictCashFlow(input: PredictCashFlowInput): Promise<PredictCashFlowOutput> {
  return predictCashFlowFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictCashFlowPrompt',
  input: {schema: PredictCashFlowInputSchema},
  output: {schema: PredictCashFlowOutputSchema},
  prompt: `You are a financial expert specializing in cash flow forecasting.

You will use the provided past income and expense data to predict future income and expenses, and identify any potential cash flow gaps.

Past Income: {{{pastIncome}}}
Past Expenses: {{{pastExpenses}}}
Prediction Horizon (months): {{{predictionHorizon}}}

Provide the predicted income, predicted expenses, and cash flow gap (income - expenses) for each month in the prediction horizon. Respond in JSON format.
`, // Ensure the prompt asks for a JSON format response
});

const predictCashFlowFlow = ai.defineFlow(
  {
    name: 'predictCashFlowFlow',
    inputSchema: PredictCashFlowInputSchema,
    outputSchema: PredictCashFlowOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
