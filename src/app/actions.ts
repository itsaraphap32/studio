'use server';

import { recommendCourses } from '@/ai/flows/course-recommendation';
import { courses } from '@/lib/data';
import type { Course } from '@/lib/data';

export async function getRecommendedCourses(): Promise<Course[]> {
  try {
    // In a real app, you'd get this from the logged-in user's data
    const mockUserInput = {
      profile: 'Experienced high school math teacher, interested in technology integration.',
      learningHistory: 'Completed "Introduction to Digital Whiteboards". Rated 4/5.',
      educationalTrends: 'AI in education, project-based learning, gamification.',
      numRecommendations: 3,
    };

    // The AI flow returns an array of course titles (strings)
    const recommendedCourseTitles = await recommendCourses(mockUserInput);
    
    // Filter our full course data based on the recommended titles
    const recommendedCoursesList = courses.filter(course => 
        recommendedCourseTitles.some(title => course.title.includes(title) || title.includes(course.title))
    );
    
    // If AI returns fewer than needed, fill up with featured courses to ensure we always show some
    if (recommendedCoursesList.length < 3) {
      const featuredCourses = courses.filter(c => c.featured && !recommendedCoursesList.find(rc => rc.id === c.id));
      const needed = 3 - recommendedCoursesList.length;
      return [...recommendedCoursesList, ...featuredCourses.slice(0, needed)];
    }

    return recommendedCoursesList.slice(0, 3);
  } catch (error) {
    console.error("Error getting course recommendations:", error);
    // Fallback to just featured courses if the AI flow fails
    return courses.filter(c => c.featured).slice(0, 3);
  }
}
