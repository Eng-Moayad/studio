"use client";

import { useState } from 'react';
import { SurveyForm } from '@/components/survey-form';
import { PasswordDialog } from '@/components/password-dialog';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleSuccess = () => {
    setIsSubmitted(true);
  };

  const handleAuthenticationSuccess = () => {
    setIsAuthenticated(true);
  };

  const renderContent = () => {
    if (!isAuthenticated) {
      return <PasswordDialog onSuccess={handleAuthenticationSuccess} />;
    }
    if (isSubmitted) {
      return (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-2xl"
        >
          <Card className="text-center overflow-hidden shadow-2xl shadow-primary/20 bg-card/80 backdrop-blur-sm border-primary/20">
            <CardContent className="p-10 sm:p-16">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1, rotate: 360 }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 20,
                    delay: 0.2,
                  }}
                >
                  <CheckCircle2 className="h-20 w-20 text-green-400 mx-auto mb-6" />
                </motion.div>
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="text-3xl font-bold mb-4 text-white"
                >
                  شكرًا لك!
                </motion.h1>
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.5 }}
                  className="text-lg text-gray-300"
                >
                  نقدر وقتك ومساهمتك القيمة في تحسين بيئة العمل. تم حفظ ردودك بنجاح.
                </motion.p>
            </CardContent>
          </Card>
        </motion.div>
      );
    }
    return <SurveyForm onSuccess={handleSuccess} />;
  }

  return (
    <main className="flex min-h-screen w-full items-center justify-center p-4 sm:p-6 md:p-8 bg-[linear-gradient(135deg,_#01012e,_#0033cc)]">
      {renderContent()}
    </main>
  );
}
