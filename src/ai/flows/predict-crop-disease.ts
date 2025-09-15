'use server';

/**
 * @fileOverview A crop disease prediction AI agent.
 *
 * - predictCropDisease - A function that handles the crop disease prediction process.
 * - PredictCropDiseaseInput - The input type for the predictCropDisease function.
 * - PredictCropDiseaseOutput - The return type for the predictCropdisease function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictCropDiseaseInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a crop, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
    language: z.string().describe('The language for the response (e.g., "en", "es", "hi").'),
});
export type PredictCropDiseaseInput = z.infer<typeof PredictCropDiseaseInputSchema>;

const PredictCropDiseaseOutputSchema = z.object({
  diseasePrediction: z.string().describe('The predicted disease of the crop.'),
  confidence: z.number().describe('The confidence level of the prediction (0-1).'),
  recommendations: z.string().describe('Recommendations for addressing the predicted disease.'),
});
export type PredictCropDiseaseOutput = z.infer<typeof PredictCropDiseaseOutputSchema>;

export async function predictCropDisease(input: PredictCropDiseaseInput): Promise<PredictCropDiseaseOutput> {
  return predictCropDiseaseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictCropDiseasePrompt',
  input: {schema: PredictCropDiseaseInputSchema},
  output: {schema: PredictCropDiseaseOutputSchema},
  prompt: `You are an AI-powered crop disease prediction system. Analyze the image of the crop and predict any potential diseases.

  Photo: {{media url=photoDataUri}}

  Based on the image, provide the disease prediction, a confidence level (0-1), and recommendations for addressing the disease.
  The response must be in the following language: {{{language}}}.
  Format the output as a JSON object with 'diseasePrediction', 'confidence', and 'recommendations' fields.`,
});

const predictCropDiseaseFlow = ai.defineFlow(
  {
    name: 'predictCropDiseaseFlow',
    inputSchema: PredictCropDiseaseInputSchema,
    outputSchema: PredictCropDiseaseOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
