'use server';

/**
 * @fileOverview Provides personalized course recommendations to teachers.
 *
 * - recommendCourses - A function that recommends courses based on user profile and learning history.
 * - RecommendCoursesInput - The input type for the recommendCourses function.
 * - RecommendCoursesOutput - The return type for the recommendCourses function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendCoursesInputSchema = z.object({
  profile: z
    .string()
    .describe('The user profile, including role, experience, and interests.'),
  learningHistory: z
    .string()
    .describe('The user learning history, including completed courses and ratings.'),
  educationalTrends: z
    .string()
    .describe('The latest educational trends.'),
  numRecommendations: z
    .number()
    .describe('The number of courses to recommend.')
    .default(3),
});
export type RecommendCoursesInput = z.infer<typeof RecommendCoursesInputSchema>;

const RecommendCoursesOutputSchema = z.array(z.string().describe('The recommended courses.'));
export type RecommendCoursesOutput = z.infer<typeof RecommendCoursesOutputSchema>;

export async function recommendCourses(input: RecommendCoursesInput): Promise<RecommendCoursesOutput> {
  return recommendCoursesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendCoursesPrompt',
  input: {schema: RecommendCoursesInputSchema},
  output: {schema: RecommendCoursesOutputSchema},
  prompt: `You are an AI course recommender. Given the following user profile, learning history, and latest educational trends, recommend the top {{{numRecommendations}}} courses that would be most relevant and beneficial for the teacher.

User Profile: {{{profile}}}

Learning History: {{{learningHistory}}}

Latest Educational Trends: {{{educationalTrends}}}

Courses: [Course1, Course2, Course3, Course4, Course5]

Output the course recommendations as a JSON array of strings.
`,
});

const recommendCoursesFlow = ai.defineFlow(
  {
    name: 'recommendCoursesFlow',
    inputSchema: RecommendCoursesInputSchema,
    outputSchema: RecommendCoursesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
