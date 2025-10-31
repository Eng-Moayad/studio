"use client";

import { useState } from 'react';
import { SurveyForm } from '@/components/survey-form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSuccess = () => {
    setIsSubmitted(true);
  };

  return (
    <main className="flex min-h-screen w-full items-center justify-center p-4 sm:p-6 md:p-8 bg-[linear-gradient(135deg,_#01012e,_#0033cc)]">
      {isSubmitted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="w-full max-w-2xl text-center overflow-hidden shadow-2xl shadow-primary/20">
            <CardContent className="p-10 sm:p-16">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring', stiffness: 260, damping: 20 }}
                >
                  <CheckCircle2 className="h-20 w-20 text-green-400 mx-auto mb-6" />
                </motion.div>
                <h1 className="text-3xl font-bold mb-4 text-primary-foreground">تم الإرسال بنجاح</h1>
                <p className="text-muted-foreground text-lg">
                  شكراً لمشاركتكم في استبيان الرضا الوظيفي. تم حفظ بياناتكم بنجاح.
                </p>
            </CardContent>
          </Card>
        </motion.div>
      ) : (
        <SurveyForm onSuccess={handleSuccess} />
      )}
    </main>
  );
}
