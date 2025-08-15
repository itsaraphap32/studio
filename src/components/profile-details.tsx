'use client'

import { useAuth } from "@/lib/auth-provider";
import { courses } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, AlertCircle } from "lucide-react";
import jsPDF from 'jspdf';

export function ProfileDetails() {
    const { user } = useAuth();

    const generateCertificate = (courseId: string) => {
        const course = courses.find(c => c.id === courseId);
        if (!course || !user) return;

        const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
        
        const userName = user.name;
        const today = new Date();
        const completionDate = `${today.getDate()} ${['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'][today.getMonth()]} ${today.getFullYear() + 543}`;
        
        // This is a simplified certificate. A real one would use a proper template/font.
        doc.setFont('Helvetica', 'bold');
        doc.setFontSize(28);
        doc.text('เกียรติบัตรฉบับนี้ให้ไว้เพื่อแสดงว่า', 148.5, 60, { align: 'center' });
        doc.setFontSize(40);
        doc.text(userName, 148.5, 85, { align: 'center' });
        doc.setFont('Helvetica', 'normal');
        doc.setFontSize(20);
        doc.text('ได้ผ่านการอบรมหลักสูตรออนไลน์', 148.5, 105, { align: 'center' });
        doc.setFont('Helvetica', 'bold');
        doc.setFontSize(26);
        doc.text(course.title, 148.5, 120, { align: 'center' });
        doc.setFont('Helvetica', 'normal');
        doc.setFontSize(18);
        doc.text(`จำนวน ${course.duration} จากแพลตฟอร์ม SAKAEO EDU-DEV`, 148.5, 135, { align: 'center' });
        doc.text(`ให้ไว้ ณ วันที่ ${completionDate}`, 148.5, 150, { align: 'center' });
        
        doc.rect(10, 10, 277, 190); 
        
        doc.save(`certificate-${course.id}-${userName}.pdf`);
    };

    if (!user) {
        return (
            <Card>
                <CardContent className="p-8 text-center">
                    <AlertCircle className="mx-auto h-12 w-12 text-muted-foreground" />
                    <p className="mt-4 text-lg">กรุณาเข้าสู่ระบบเพื่อดูข้อมูลส่วนตัวและเกียรติบัตรของคุณ</p>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-2xl">{user.name}</CardTitle>
                <p className="text-muted-foreground">{user.email}</p>
            </CardHeader>
            <CardContent>
                <hr className="my-6" />
                <h3 className="text-xl font-semibold mb-4">เกียรติบัตรของฉัน</h3>
                <div className="space-y-4">
                    {user.completedCourses?.length > 0 ? (
                        user.completedCourses.map(courseId => {
                            const course = courses.find(c => c.id === courseId);
                            if (!course) return null;
                            return (
                                <div key={courseId} className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-secondary p-4 rounded-lg">
                                    <div>
                                        <p className="font-semibold">{course.title}</p>
                                        <p className="text-sm text-green-600">ผ่านการอบรมแล้ว</p>
                                    </div>
                                    <Button 
                                        onClick={() => generateCertificate(courseId)}
                                        className="bg-green-600 hover:bg-green-700 text-white mt-2 sm:mt-0 rounded-full"
                                    >
                                        <Download className="mr-2 h-4 w-4" />
                                        ดาวน์โหลด
                                    </Button>
                                </div>
                            );
                        })
                    ) : (
                        <p className="text-muted-foreground">ยังไม่มีเกียรติบัตร</p>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
