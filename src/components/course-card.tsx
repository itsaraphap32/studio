import Link from 'next/link';
import Image from 'next/image';
import type { Course } from '@/lib/data';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CourseCardProps {
  course: Course;
  className?: string;
}

export function CourseCard({ course, className }: CourseCardProps) {
  return (
    <Card className={cn("flex flex-col overflow-hidden transition-transform duration-300 ease-in-out hover:-translate-y-2 hover:shadow-xl", className)}>
      <CardHeader className="p-0">
        <div className="relative h-48 w-full">
            <Image
                src={`https://placehold.co/600x400.png`}
                data-ai-hint="online learning"
                alt={course.title}
                fill
                className="object-cover"
            />
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col p-6">
        <CardTitle className="mb-2 h-14 text-xl font-bold leading-tight">{course.title}</CardTitle>
        <p className="mb-4 h-24 flex-grow overflow-hidden text-muted-foreground">{course.description}</p>
      </CardContent>
      <CardFooter className="flex items-center justify-between p-6 pt-0">
        <div className="flex items-center text-sm text-muted-foreground">
          <Clock className="mr-1 h-4 w-4" />
          <span>{course.duration}</span>
        </div>
        <Button asChild className="rounded-full">
          <Link href={`/courses/${course.id}`}>ดูรายละเอียด</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
