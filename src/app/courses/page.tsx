import { CourseCard } from '@/components/course-card';
import { courses } from '@/lib/data';

export default function CoursesPage() {
  return (
    <div className="container mx-auto p-6">
      <h1 className="mb-6 text-3xl font-bold text-foreground">หลักสูตรทั้งหมด</h1>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
}
