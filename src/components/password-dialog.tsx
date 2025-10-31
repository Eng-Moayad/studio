"use client";

import { useState } from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { KeyRound, Loader2 } from 'lucide-react';
import { motion } from "framer-motion";


const CORRECT_CODE = '2025';

export function PasswordDialog({ onSuccess }: { onSuccess: () => void }) {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate a short delay for a better user experience
    setTimeout(() => {
      if (code === CORRECT_CODE) {
        onSuccess();
      } else {
        setError('الرمز غير صحيح. يرجى المحاولة مرة أخرى.');
        setCode('');
      }
      setIsLoading(false);
    }, 500);
  };

  return (
     <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
      <Card className="text-center overflow-hidden shadow-2xl shadow-primary/20 bg-card/80 backdrop-blur-sm border-primary/20">
        <form onSubmit={handleSubmit}>
          <CardHeader>
            <div className="mx-auto bg-primary/20 rounded-full p-3 w-fit">
              <KeyRound className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-2xl font-bold text-white pt-4">مطلوب رمز الدخول</CardTitle>
            <CardDescription className="text-gray-300">
              الرجاء إدخال الرمز للوصول إلى الاستبيان.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 px-8">
            <div className="space-y-2">
              <Input
                id="password"
                type="password"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="****"
                className="text-center text-2xl tracking-[0.5em] bg-input text-white font-mono"
                required
                autoFocus
              />
              <p className="text-sm text-muted-foreground">تلميح: <span className="font-mono">2---5</span></p>
            </div>
            {error && <p className="text-destructive text-sm font-medium">{error}</p>}
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full font-bold" disabled={isLoading}>
              {isLoading ? <Loader2 className="ms-2 h-5 w-5 animate-spin" /> : 'دخول'}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </motion.div>
  );
}
