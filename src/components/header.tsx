"use client";
import Link from 'next/link';
import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/lib/auth-provider';
import { AuthModal } from '@/components/auth-modal';

export function Header() {
  const { user, logout } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 bg-card/80 shadow-sm backdrop-blur-sm">
        <nav className="container mx-auto flex h-16 items-center justify-between px-6">
          <Link href="/" className="flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <BookOpen className="h-6 w-6" />
            </div>
            <span className="text-2xl font-bold text-foreground">SAKAEO EDU-DEV</span>
          </Link>
          <div className="hidden items-center space-x-6 md:flex">
            <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
              หน้าแรก
            </Link>
            <Link href="/courses" className="text-muted-foreground hover:text-primary transition-colors">
              หลักสูตรทั้งหมด
            </Link>
            <Link href="/profile" className="text-muted-foreground hover:text-primary transition-colors">
              โปรไฟล์ของฉัน
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <span className="hidden font-medium sm:block">สวัสดี, {user.name}</span>
                <Button variant="ghost" size="sm" onClick={logout} className="text-red-500 hover:text-red-600 hover:bg-red-50">
                  ออกจากระบบ
                </Button>
              </>
            ) : (
              <Button onClick={() => setIsModalOpen(true)} className="rounded-full">เข้าสู่ระบบ</Button>
            )}
          </div>
        </nav>
      </header>
      <AuthModal isOpen={isModalOpen} onOpenChange={setIsModalOpen} />
    </>
  );
}
