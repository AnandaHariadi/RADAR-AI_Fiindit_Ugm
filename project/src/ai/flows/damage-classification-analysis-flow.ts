
'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DamageClassificationAnalysisInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe("A photo of a damaged area as a data URI."),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
});
export type DamageClassificationAnalysisInput = z.infer<typeof DamageClassificationAnalysisInputSchema>;

const DamageClassificationAnalysisOutputSchema = z.object({
  damageLevel: z.enum(['No Damage', 'Minor Damage', 'Major Damage', 'Destroyed']),
  urgencyScore: z.number().min(0).max(100).describe('Urgency score for rescue missions.'),
  estimatedAffectedResidents: z.number().describe('Estimated number of people living in or near the affected building.'),
  buildingType: z.string().describe('Type of building identified (e.g., Residential, Commercial, Hospital).'),
  recommendedLogistics: z.array(z.string()).describe('List of needed items (e.g., Food, Medicine, Tents).'),
  location: z.object({
    latitude: z.number(),
    longitude: z.number(),
    source: z.enum(['GPS Metadata', 'Manual Input', 'Inferred from Image']),
    address: z.string().describe('Approximate address or region name.'),
  }),
});
export type DamageClassificationAnalysisOutput = z.infer<typeof DamageClassificationAnalysisOutputSchema>;

export async function damageClassificationAnalysis(
  input: DamageClassificationAnalysisInput
): Promise<DamageClassificationAnalysisOutput> {
  return damageClassificationAnalysisFlow(input);
}

const damageClassificationAnalysisPrompt = ai.definePrompt({
  name: 'damageClassificationAnalysisPrompt',
  input: {schema: DamageClassificationAnalysisInputSchema},
  output: {schema: DamageClassificationAnalysisOutputSchema},
  prompt: `You are an expert disaster assessment AI. Analyze the provided image.
  
  1. Classify damage: 'No Damage', 'Minor Damage', 'Major Damage', 'Destroyed'.
  2. Estimate how many residents might be affected based on building size and density.
  3. Identify building type.
  4. List 3-5 critical logistics needs for this specific situation.
  5. Provide a 0-100 urgency score.
  6. Extract or infer location.
  
  Photo: {{media url=photoDataUri}}
  {{#if latitude}}Input Lat: {{{latitude}}}{{/if}}
  {{#if longitude}}Input Long: {{{longitude}}}{{/if}}`,
});

const damageClassificationAnalysisFlow = ai.defineFlow(
  {
    name: 'damageClassificationAnalysisFlow',
    inputSchema: DamageClassificationAnalysisInputSchema,
    outputSchema: DamageClassificationAnalysisOutputSchema,
  },
  async input => {
    const {output} = await damageClassificationAnalysisPrompt(input);
    if (!output) throw new Error('Failed to analyze image.');
    return output;
  }
);
