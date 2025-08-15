"use client";

import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/lib/auth-provider';
import { useToast } from '@/hooks/use-toast';

interface AuthModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export function AuthModal({ isOpen, onOpenChange }: AuthModalProps) {
  const [isLoginView, setIsLoginView] = useState(true);
  const { login, register, loading } = useAuth();
  const { toast } = useToast();

  const handleLogin = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;
    login(email);
    toast({ title: "เข้าสู่ระบบสำเร็จ", description: "ยินดีต้อนรับกลับมาค่ะ" });
    onOpenChange(false);
  };

  const handleRegister = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    register(name, email);
    toast({ title: "ลงทะเบียนสำเร็จ", description: "ยินดีต้อนรับสู่แพลตฟอร์มของเรา" });
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        {isLoginView ? (
          <>
            <DialogHeader>
              <DialogTitle className="text-center text-2xl font-bold">เข้าสู่ระบบ</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="login-email">อีเมล</Label>
                <Input id="login-email" name="email" type="email" placeholder="teacher@example.com" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="login-password">รหัสผ่าน</Label>
                <Input id="login-password" name="password" type="password" required />
              </div>
              <Button type="submit" className="w-full rounded-full" disabled={loading}>
                {loading ? 'กำลังโหลด...' : 'เข้าสู่ระบบ'}
              </Button>
            </form>
            <p className="text-center text-sm text-muted-foreground">
              ยังไม่มีบัญชี?{' '}
              <Button variant="link" className="p-0" onClick={() => setIsLoginView(false)}>
                ลงทะเบียนที่นี่
              </Button>
            </p>
          </>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="text-center text-2xl font-bold">ลงทะเบียน</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="register-name">ชื่อ-นามสกุล</Label>
                <Input id="register-name" name="name" placeholder="คุณครูใจดี" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="register-email">อีเมล</Label>
                <Input id="register-email" name="email" type="email" placeholder="teacher@example.com" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="register-password">รหัสผ่าน (6 ตัวอักษรขึ้นไป)</Label>
                <Input id="register-password" name="password" type="password" required />
              </div>
              <Button type="submit" className="w-full rounded-full bg-accent text-accent-foreground hover:bg-accent/90" disabled={loading}>
                 {loading ? 'กำลังโหลด...' : 'ลงทะเบียน'}
              </Button>
            </form>
            <p className="text-center text-sm text-muted-foreground">
              มีบัญชีอยู่แล้ว?{' '}
              <Button variant="link" className="p-0" onClick={() => setIsLoginView(true)}>
                เข้าสู่ระบบที่นี่
              </Button>
            </p>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
