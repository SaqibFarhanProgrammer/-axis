'use server';
/**
 * @fileOverview An AI agent that provides sizing recommendations for clothing items.
 *
 * - aiSizingRecommendations - A function that handles the AI sizing recommendation process.
 * - AISizingRecommendationsInput - The input type for the aiSizingRecommendations function.
 * - AISizingRecommendationsOutput - The return type for the aiSizingRecommendations function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AISizingRecommendationsInputSchema = z.object({
  userId: z.string().describe('The ID of the user requesting the sizing recommendation.'),
  productId: z.string().describe('The ID of the product for which sizing is being recommended.'),
  userMeasurements: z.object({
    chest: z.number().optional().describe('User\'s chest measurement in inches or cm.'),
    waist: z.number().optional().describe('User\'s waist measurement in inches or cm.'),
    hips: z.number().optional().describe('User\'s hips measurement in inches or cm.'),
    inseam: z.number().optional().describe('User\'s inseam measurement in inches or cm.'),
    height: z.number().optional().describe('User\'s height in inches or cm.'),
    weight: z.number().optional().describe('User\'s weight in lbs or kg.'),
  }).optional().describe('Optional, current measurements of the user. Units (e.g., inches, cm) should be consistent.'),
});
export type AISizingRecommendationsInput = z.infer<typeof AISizingRecommendationsInputSchema>;

const AISizingRecommendationsOutputSchema = z.object({
  recommendedSize: z.string().describe('The recommended size for the user for the given product (e.g., S, M, L, XL, 32, 34).'),
  reasoning: z.string().describe('A detailed explanation for the sizing recommendation, considering user data, product details, and fit.'),
});
export type AISizingRecommendationsOutput = z.infer<typeof AISizingRecommendationsOutputSchema>;

// Dummy data for simulation
const dummyUserData = {
  'user-123': {
    pastPurchases: [
      { productId: 'shirt-A', size: 'M', fitFeedback: 'perfect' },
      { productId: 'pants-B', size: '32', fitFeedback: 'slightly tight' },
      { productId: 'jacket-C', size: 'L', fitFeedback: 'a bit loose' },
    ],
    preferences: {
      fitPreference: 'comfortably relaxed',
      brandSizingNotes: { 'BrandX': 'runs small' },
    },
    savedMeasurements: {
      chest: 38,
      waist: 30,
      hips: 37,
      inseam: 30,
      height: 68, // inches
    },
  },
};

const dummyProductData = {
  'product-456': {
    name: 'Classic T-Shirt',
    brand: 'BrandX',
    sizeChart: {
      'S': { chest: 34, waist: 28 },
      'M': { chest: 36, waist: 30 },
      'L': { chest: 38, waist: 32 },
      'XL': { chest: 40, waist: 34 },
    },
    fitDetails: 'Regular fit, crew neck. Made from 100% pre-shrunk cotton.',
    material: 'Cotton',
    customerSizingReviews: [
      'True to size. Bought my usual M.',
      'Runs a little small, size up if you prefer a looser fit.',
      'Perfect fit, very comfortable.',
    ],
  },
  'product-789': {
    name: 'Slim Fit Jeans',
    brand: 'DenimCo',
    sizeChart: {
      '28': { waist: 28, inseam: 30 },
      '30': { waist: 30, inseam: 31 },
      '32': { waist: 32, inseam: 32 },
      '34': { waist: 34, inseam: 32 },
    },
    fitDetails: 'Slim fit through the thigh and tapers to the ankle. Slight stretch for comfort.',
    material: '98% Cotton, 2% Elastane',
    customerSizingReviews: [
      'These run very small, had to exchange for two sizes up!',
      'Great fit, true to my usual jean size.',
      'Material has good stretch, consider one size down if you like it very snug.',
    ],
  },
};

const getUserDataTool = ai.defineTool(
  {
    name: 'getUserData',
    description: 'Retrieves past purchase history, preferences, and saved measurements for a given user.',
    inputSchema: z.object({
      userId: z.string().describe('The ID of the user.'),
    }),
    outputSchema: z.object({
      pastPurchases: z.array(
        z.object({
          productId: z.string(),
          size: z.string(),
          fitFeedback: z.string().optional(),
        })
      ).optional(),
      preferences: z.object({
        fitPreference: z.string().optional(),
        brandSizingNotes: z.record(z.string()).optional(),
      }).optional(),
      savedMeasurements: AISizingRecommendationsInputSchema.shape.userMeasurements.optional(),
    }),
  },
  async (input) => {
    // Simulate fetching user data from a database or service
    const userData = dummyUserData[input.userId as keyof typeof dummyUserData];
    return userData || {};
  }
);

const getProductDataTool = ai.defineTool(
  {
    name: 'getProductData',
    description: 'Retrieves product-specific details such as size chart, fit description, material, and customer sizing reviews.',
    inputSchema: z.object({
      productId: z.string().describe('The ID of the product.'),
    }),
    outputSchema: z.object({
      name: z.string(),
      brand: z.string(),
      sizeChart: z.record(z.record(z.number())),
      fitDetails: z.string(),
      material: z.string(),
      customerSizingReviews: z.array(z.string()).optional(),
    }),
  },
  async (input) => {
    // Simulate fetching product data from a database or service
    const productData = dummyProductData[input.productId as keyof typeof dummyProductData];
    if (!productData) {
      throw new Error(`Product with ID ${input.productId} not found.`);
    }
    return productData;
  }
);

const aiSizingRecommendationsPrompt = ai.definePrompt({
  name: 'aiSizingRecommendationsPrompt',
  input: { schema: AISizingRecommendationsInputSchema },
  output: { schema: AISizingRecommendationsOutputSchema },
  tools: [getUserDataTool, getProductDataTool],
  prompt: `You are an AI-powered personal stylist and sizing expert for a luxury fashion brand named AXIS. Your goal is to recommend the most appropriate clothing size for a user based on all available information, and provide clear reasoning.

Here is the user's request:
User ID: {{{userId}}}
Product ID: {{{productId}}}

{{#if userMeasurements}}
User provided current measurements:
Chest: {{{userMeasurements.chest}}} inches/cm
Waist: {{{userMeasurements.waist}}} inches/cm
Hips: {{{userMeasurements.hips}}} inches/cm
Inseam: {{{userMeasurements.inseam}}} inches/cm
Height: {{{userMeasurements.height}}} inches/cm
Weight: {{{userMeasurements.weight}}} lbs/kg
{{else}}
No current user measurements were directly provided.
{{/if}}

Use the 'getUserData' tool to fetch the user's past purchase history, preferences, and any saved measurements.
Use the 'getProductData' tool to fetch product-specific details like the size chart, fit description, material, and customer sizing reviews.

Analyze the following:
1.  **User Data**: Their past purchases (sizes and fit feedback), stated fit preferences, and any brand-specific sizing notes.
2.  **User Measurements**: Compare their current or saved measurements against the product's size chart.
3.  **Product Details**: The product's specific size chart, its stated fit (e.g., 'slim fit', 'relaxed fit'), and material (e.g., 'stretch', 'rigid').
4.  **Customer Reviews**: Look for patterns or common feedback regarding how the product fits (e.g., 'runs small', 'true to size').

Based on this comprehensive analysis, recommend *one* size and provide a detailed explanation of why that size is the best fit, taking into account potential discrepancies between brands or fits, and user preferences. If an exact match isn't obvious, explain the trade-offs.

Example Output:
{
  "recommendedSize": "M",
  "reasoning": "Based on your past purchase of 'shirt-A' in size M with perfect fit, and your saved chest measurement of 38 inches, which aligns with the product's size chart for size M. Although some customer reviews suggest it runs slightly small, your preference for a comfortably relaxed fit, combined with your measurements, indicates size M should provide the desired comfort and fit."
}

Strictly output a JSON object conforming to the AISizingRecommendationsOutputSchema.
`,
});

const aiSizingRecommendationsFlow = ai.defineFlow(
  {
    name: 'aiSizingRecommendationsFlow',
    inputSchema: AISizingRecommendationsInputSchema,
    outputSchema: AISizingRecommendationsOutputSchema,
  },
  async (input) => {
    const { output } = await aiSizingRecommendationsPrompt(input);
    if (!output) {
      throw new Error('Failed to get a sizing recommendation from the AI model.');
    }
    return output;
  }
);

export async function aiSizingRecommendations(input: AISizingRecommendationsInput): Promise<AISizingRecommendationsOutput> {
  return aiSizingRecommendationsFlow(input);
}
