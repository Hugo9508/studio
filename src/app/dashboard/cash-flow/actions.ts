"use server";

import { z } from "zod";
import { predictCashFlow } from "@/ai/flows/predict-cash-flow";
import type { PredictCashFlowOutput as PredictCashFlowOutputType } from "@/ai/flows/predict-cash-flow";


export type PredictCashFlowOutput = PredictCashFlowOutputType;

const formSchema = z.object({
  pastIncome: z.string(),
  pastExpenses: z.string(),
  predictionHorizon: z.coerce.number(),
});

interface ActionState {
  data?: PredictCashFlowOutput;
  error?: string;
}

export async function predictCashFlowAction(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  try {
    const validatedFields = formSchema.safeParse({
      pastIncome: formData.get("pastIncome"),
      pastExpenses: formData.get("pastExpenses"),
      predictionHorizon: formData.get("predictionHorizon"),
    });

    if (!validatedFields.success) {
      return { error: "Dados inválidos." };
    }

    const result = await predictCashFlow(validatedFields.data);

    if (!result || !result.predictedIncome || !result.predictedExpenses) {
        return { error: "A IA não conseguiu gerar uma previsão. Tente ajustar os dados de entrada." };
    }

    return { data: result };
  } catch (e) {
    console.error(e);
    return { error: "Ocorreu um erro ao processar a previsão. Tente novamente." };
  }
}
