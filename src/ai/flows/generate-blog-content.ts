'use server';

/**
 * @fileOverview Generates SEO-optimized blog post drafts on relevant topics.
 *
 * - generateBlogContent - A function that handles the blog content generation process.
 * - GenerateBlogContentInput - The input type for the generateBlogContent function.
 * - GenerateBlogContentOutput - The return type for the generateBlogContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateBlogContentInputSchema = z.object({
  topic: z
    .string()
    .describe('The topic of the blog post to generate, e.g., \'Best Free Text to Speech Tools 2025\'.'),
});
export type GenerateBlogContentInput = z.infer<typeof GenerateBlogContentInputSchema>;

const GenerateBlogContentOutputSchema = z.object({
  title: z.string().describe('The title of the blog post.'),
  content: z.string().describe('The full content of the SEO-optimized blog post.'),
});
export type GenerateBlogContentOutput = z.infer<typeof GenerateBlogContentOutputSchema>;

export async function generateBlogContent(input: GenerateBlogContentInput): Promise<GenerateBlogContentOutput> {
  return generateBlogContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateBlogContentPrompt',
  input: {schema: GenerateBlogContentInputSchema},
  output: {schema: GenerateBlogContentOutputSchema},
  prompt: `You are an expert SEO content writer. Generate a complete, SEO-optimized blog post on the topic: {{{topic}}}. The blog post should have a title and the full content. Ensure the content is high-quality, engaging, and optimized for search engines. Use appropriate headings, subheadings, and keywords to improve readability and search ranking.\n\nMake sure to include a meta title, meta description, and relevant OG tags to enhance SEO performance. Structure the content with H1, H2, and H3 headings, and incorporate internal and external links where appropriate.\n\nThe target audience is content creators, marketers, and anyone interested in text-to-speech technology. Use a friendly, modern, and easy-to-read tone. Be semi-technical and build trust with the audience.
\nBlog Post Topic: {{{topic}}}`,
});

const generateBlogContentFlow = ai.defineFlow(
  {
    name: 'generateBlogContentFlow',
    inputSchema: GenerateBlogContentInputSchema,
    outputSchema: GenerateBlogContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
