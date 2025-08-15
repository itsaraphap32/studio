'use client';

import { useState } from 'react';
import type { Course } from '@/lib/data';
import { useAuth } from '@/lib/auth-provider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { CheckCircle, MessageSquare } from 'lucide-react';

interface CourseDetailProps {
  course: Course;
}

interface Comment {
  user: string;
  text: string;
}

export function CourseDetail({ course }: CourseDetailProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isCompleted, setIsCompleted] = useState(user?.completedCourses.includes(course.id) ?? false);
  const [answers, setAnswers] = useState<{ [key: string]: string }>({});
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');

  const handleQuizSubmit = () => {
    if (!user) {
        toast({ title: 'กรุณาเข้าสู่ระบบ', description: 'คุณต้องเข้าสู่ระบบก่อนส่งแบบทดสอบ', variant: 'destructive' });
        return;
    }
    
    const correct = course.quiz.every((q, index) => answers[`q${index}`] === q.a[0]);
    
    if (correct) {
      setIsCompleted(true);
      if (!user.completedCourses.includes(course.id)) {
        user.completedCourses.push(course.id);
      }
      toast({ title: 'ยินดีด้วย!', description: 'คุณผ่านแบบทดสอบแล้ว สามารถดาวน์โหลดเกียรติบัตรได้ที่หน้าโปรไฟล์', className: 'bg-green-100 border-green-400' });
    } else {
      toast({ title: 'คำตอบยังไม่ถูกต้อง', description: 'ลองทบทวนเนื้อหาและพยายามอีกครั้งนะคะ', variant: 'destructive' });
    }
  };

  const handlePostComment = () => {
    if (!user) {
        toast({ title: 'กรุณาเข้าสู่ระบบ', description: 'คุณต้องเข้าสู่ระบบเพื่อแสดงความคิดเห็น', variant: 'destructive' });
        return;
    }
    if (newComment.trim()) {
      setComments([...comments, { user: user.name, text: newComment }]);
      setNewComment('');
    }
  };

  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle className="text-4xl font-bold">{course.title}</CardTitle>
        <p className="pt-2 text-muted-foreground">{course.description}</p>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="aspect-video w-full overflow-hidden rounded-lg shadow-inner">
          <iframe
            src={`https://www.youtube.com/embed/${course.videoId}`}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full"
          ></iframe>
        </div>

        <div>
          <h2 className="mb-4 text-2xl font-semibold">ทำแบบทดสอบหลังเรียน</h2>
          {isCompleted ? (
            <div className="flex items-center rounded-lg bg-green-50 p-4 font-medium text-green-700">
              <CheckCircle className="mr-2 h-5 w-5" />
              คุณผ่านการอบรมหลักสูตรนี้แล้ว
            </div>
          ) : (
            <>
              <p className="mb-4 text-muted-foreground">เมื่อเรียนจบแล้ว กรุณาทำแบบทดสอบเพื่อรับเกียรติบัตร (ต้องตอบถูกทุกข้อ)</p>
              <div className="space-y-6">
                {course.quiz.map((q, index) => (
                  <div key={index}>
                    <p className="mb-2 font-medium">{`${index + 1}. ${q.q}`}</p>
                    <RadioGroup onValueChange={(value) => setAnswers({ ...answers, [`q${index}`]: value })}>
                      {q.a.map((ans, ansIndex) => (
                        <div key={ansIndex} className="flex items-center space-x-2 p-2 rounded-md hover:bg-secondary">
                          <RadioGroupItem value={ans} id={`q${index}a${ansIndex}`} />
                          <Label htmlFor={`q${index}a${ansIndex}`} className="cursor-pointer">{ans}</Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>
                ))}
              </div>
              <Button onClick={handleQuizSubmit} className="mt-6 rounded-full px-6 py-3 text-lg" disabled={!user}>ส่งคำตอบ</Button>
            </>
          )}
        </div>
        
        <hr className="my-8" />
        
        <div>
          <h2 className="mb-4 flex items-center text-2xl font-semibold">
            <MessageSquare className="mr-2 h-6 w-6" /> ชุมชนแห่งการเรียนรู้ (PLC)
          </h2>
          <div className="mb-6 space-y-4">
            {comments.length > 0 ? comments.map((comment, index) => (
              <div key={index} className="rounded-lg border bg-card p-4 shadow-sm">
                <p className="font-semibold text-primary">{comment.user}</p>
                <p className="text-foreground/90">{comment.text}</p>
              </div>
            )) : <p className="text-muted-foreground">ยังไม่มีความคิดเห็น...</p>}
          </div>
          <div className="rounded-lg bg-secondary p-4">
            <h3 className="font-semibold mb-2">ร่วมแสดงความคิดเห็น</h3>
            <Textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="แบ่งปันความรู้หรือตั้งคำถามที่นี่..."
              className="bg-card"
            />
            <Button onClick={handlePostComment} className="mt-2 rounded-full" disabled={!user}>ส่งข้อความ</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
