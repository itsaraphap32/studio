import { getRecommendedCourses } from '@/app/actions';
import { CourseCard } from '@/components/course-card';
import { RecommendedCourses } from '@/components/recommended-courses';

export default function Home() {
  return (
    <div className="container mx-auto p-6">
      <div className="mb-8 rounded-xl bg-gradient-to-r from-primary to-accent p-10 text-center text-white shadow-lg">
        <h1 className="mb-2 text-4xl font-bold">ยินดีต้อนรับสู่ SAKAEO EDU-DEV</h1>
        <p className="text-lg">ศูนย์กลางการเรียนรู้และพัฒนาศักยภาพครูและบุคลากรทางการศึกษา สพม.สระแก้ว</p>
      </div>

      <h2 className="mb-6 text-2xl font-bold text-foreground">หลักสูตรแนะนำสำหรับคุณ</h2>
      <RecommendedCourses />
    </div>
  );
}
