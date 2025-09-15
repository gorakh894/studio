"use server";

import { z } from "zod";
import { predictCropDisease } from "@/ai/flows/predict-crop-disease";
import { summarizeRelevantInformation } from "@/ai/flows/summarize-relevant-information";
import { providePersonalizedAdvice } from "@/ai/flows/provide-personalized-advice";

const knowledgeBaseSchema = z.object({
  query: z.string().min(1, "Query cannot be empty."),
});

export async function getKnowledgeBaseSummary(prevState: any, formData: FormData) {
  const validatedFields = knowledgeBaseSchema.safeParse({
    query: formData.get("query"),
  });

  if (!validatedFields.success) {
    return {
      data: null,
      error: validatedFields.error.flatten().fieldErrors.query?.join(", "),
    };
  }

  try {
    const knowledgeBase = `
      - Organic pest control for tomatoes includes planting marigolds nearby to deter nematodes and using neem oil spray for aphids and whiteflies.
      - Regular pruning of lower leaves improves air circulation and can reduce fungal diseases like early blight.
      - Potato blight is a fungal disease (Phytophthora infestans) that thrives in cool, wet weather. Symptoms include brown-black lesions on leaves and stems.
      - To manage potato blight, use certified disease-free seed potatoes, ensure good spacing for air flow, and apply copper-based fungicides preventatively during high-risk weather.
      - Corn leaf yellowing can be due to nitrogen deficiency, especially in young plants. Sidedressing with a nitrogen-rich fertilizer can help. It can also be caused by water stress (too much or too little).
      - Crop rotation is crucial for soil health and disease management. Avoid planting crops from the same family in the same spot for at least 3 years.
    `;
    const result = await summarizeRelevantInformation({
      query: validatedFields.data.query,
      knowledgeBase,
    });
    return { data: result, error: null };
  } catch (error) {
    console.error(error);
    return { data: null, error: "Failed to get summary from AI. Please try again." };
  }
}

const adviceSchema = z.object({
  query: z.string().min(1, "Question cannot be empty."),
  cropType: z.string().min(1, "Crop type cannot be empty."),
  region: z.string().min(1, "Region cannot be empty."),
});

export async function getPersonalizedAdvice(prevState: any, formData: FormData) {
  const validatedFields = adviceSchema.safeParse({
    query: formData.get("query"),
    cropType: formData.get("cropType"),
    region: formData.get("region"),
  });

  if (!validatedFields.success) {
    return {
      data: null,
      error: "All fields are required.",
    };
  }

  try {
    const diseaseForecasts = "Light risk of mildew in the next 48 hours due to humidity.";
    const result = await providePersonalizedAdvice({
      ...validatedFields.data,
      diseaseForecasts,
    });
    return { data: result, error: null };
  } catch (error) {
    console.error(error);
    return { data: null, error: "Failed to get advice from AI. Please try again." };
  }
}

async function fileToDataUri(file: File) {
  const buffer = await file.arrayBuffer();
  const base64 = Buffer.from(buffer).toString("base64");
  return `data:${file.type};base64,${base64}`;
}


const diseaseSchema = z.object({
  'crop-image': z.instanceof(File).refine(file => file.size > 0, 'Image is required.'),
  language: z.string(),
});

export async function predictCropDiseaseAction(prevState: any, formData: FormData) {
  const validatedFields = diseaseSchema.safeParse({
    'crop-image': formData.get("crop-image"),
    language: formData.get("language"),
  });
  
  if (!validatedFields.success) {
    return {
      data: null,
      error: "An image file is required.",
    };
  }

  try {
    const photoDataUri = await fileToDataUri(validatedFields.data['crop-image']);
    const result = await predictCropDisease({
      photoDataUri,
      language: validatedFields.data.language,
    });
    return { data: result, error: null };
  } catch (error) {
    console.error(error);
    return { data: null, error: "Failed to predict disease from AI. Please try again." };
  }
}
