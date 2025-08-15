import { courses } from '@/lib/data';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { CourseDetail } from '@/components/course-detail';
import { notFound } from 'next/navigation';

export default function CourseDetailPage({ params }: { params: { id: string } }) {
  const course = courses.find((c) => c.id === params.id);

  if (!course) {
    notFound();
  }

  return (
    <div className="container mx-auto p-6">
      <Link href="/courses" className="mb-6 inline-flex items-center text-primary hover:underline">
        <ArrowLeft className="mr-2 h-4 w-4" />
        กลับไปหน้าหลักสูตรทั้งหมด
      </Link>
      <CourseDetail course={course} />
    </div>
  );
}
