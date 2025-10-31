"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { AnimatePresence, motion } from "framer-motion";
import type { z } from "zod";
import {
  User,
  Building,
  Briefcase,
  PenLine,
  Loader2,
  CalendarDays,
  Replace,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { surveySchema } from "@/lib/definitions";
import { submitSurvey } from "@/app/actions";

const satisfactionQuestions = [
  { id: "workEnvironment", label: "هل أنت راضٍ عن بيئة عملك؟" },
  { id: "workload", label: "هل أنت راضٍ عن عبء العمل؟" },
  { id: "recognition", label: "هل تشعر بالتقدير في عملك؟" },
] as const;

const satisfactionLevels = [
  { value: "excellent", label: "ممتاز" },
  { value: "very_good", label: "جيد جدًا" },
  { value: "good", label: "جيد" },
  { value: "medium", label: "متوسط" },
  { value: "not_satisfied", label: "غير راضٍ" },
];

const workPeriods = [
  "أقل من سنة",
  "1-3 سنوات",
  "3-5 سنوات",
  "5-10 سنوات",
  "أكثر من 10 سنوات",
];
const ageGroups = ["أقل من 25", "25-34", "35-44", "45-54", "55 أو أكبر"];

type SurveyFormValues = z.infer<typeof surveySchema>;

export function SurveyForm({ onSuccess }: { onSuccess: () => void }) {
  const { toast } = useToast();
  const form = useForm<SurveyFormValues>({
    resolver: zodResolver(surveySchema),
    defaultValues: {
      name: "",
      department: "",
      jobTitle: "",
      satisfaction: {
        workEnvironment: { answer: undefined, level: undefined },
        workload: { answer: undefined, level: undefined },
        recognition: { answer: undefined, level: undefined },
      },
      workPeriod: "",
      transfers: 0,
      ageGroup: "",
      suggestions: "",
    },
  });

  const watchedSatisfaction = form.watch("satisfaction");
  const showSuggestionBox = React.useMemo(() => {
    return Object.values(watchedSatisfaction).some((q) => q.answer === "no");
  }, [watchedSatisfaction]);

  async function onSubmit(data: SurveyFormValues) {
    const result = await submitSurvey(data);
    if (result.success) {
      onSuccess();
    } else {
      toast({
        variant: "destructive",
        title: "حدث خطأ",
        description:
          result.error || "فشل إرسال الاستبيان. يرجى المحاولة مرة أخرى.",
      });
    }
  }

  return (
    <Card className="w-full max-w-3xl shadow-2xl shadow-primary/20">
      <CardHeader className="text-center">
        <CardTitle className="text-3xl font-bold tracking-tight">
          Istimara2025
        </CardTitle>
        <CardDescription className="text-lg">
          استبيان الرضا الوظيفي
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <section className="space-y-4">
              <h2 className="text-xl font-semibold">1. معلومات الموظف</h2>
              <div className="grid md:grid-cols-3 gap-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center">
                        <User className="ms-2 h-4 w-4" />
                        الاسم
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="الاسم الكامل"
                          className="text-right"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="department"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center">
                        <Building className="ms-2 h-4 w-4" />
                        القسم
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="مثال: الموارد البشرية"
                          className="text-right"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="jobTitle"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center">
                        <Briefcase className="ms-2 h-4 w-4" />
                        المسمى الوظيفي
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="مثال: مدير مشروع"
                          className="text-right"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </section>
            <Separator />

            <section className="space-y-6">
              <h2 className="text-xl font-semibold">2. الرضا الوظيفي</h2>
              {satisfactionQuestions.map((q, index) => (
                <FormField
                  key={q.id}
                  control={form.control}
                  name={`satisfaction.${q.id}`}
                  render={({ field }) => (
                    <FormItem className="space-y-3 rounded-lg border p-4">
                      <FormLabel className="text-base">{`${index + 1}. ${
                        q.label
                      }`}</FormLabel>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name={`satisfaction.${q.id}.answer`}
                          render={({ field: answerField }) => (
                            <FormItem>
                              <FormControl>
                                <RadioGroup
                                  onValueChange={answerField.onChange}
                                  defaultValue={answerField.value}
                                  className="flex items-center space-x-4 space-x-reverse"
                                >
                                  <FormItem className="flex items-center space-x-2 space-x-reverse">
                                    <FormControl>
                                      <RadioGroupItem value="yes" />
                                    </FormControl>
                                    <FormLabel className="font-normal">
                                      نعم
                                    </FormLabel>
                                  </FormItem>
                                  <FormItem className="flex items-center space-x-2 space-x-reverse">
                                    <FormControl>
                                      <RadioGroupItem value="no" />
                                    </FormControl>
                                    <FormLabel className="font-normal">
                                      لا
                                    </FormLabel>
                                  </FormItem>
                                </RadioGroup>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name={`satisfaction.${q.id}.level`}
                          render={({ field: levelField }) => (
                            <FormItem>
                              <Select
                                onValueChange={levelField.onChange}
                                defaultValue={levelField.value}
                                dir="rtl"
                              >
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="اختر مستوى الرضا" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {satisfactionLevels.map((level) => (
                                    <SelectItem
                                      key={level.value}
                                      value={level.value}
                                    >
                                      {level.label}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </FormItem>
                  )}
                />
              ))}
            </section>

            <AnimatePresence>
              {showSuggestionBox && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <Separator className="my-8" />
                  <section className="space-y-4">
                    <h2 className="text-xl font-semibold">
                      اقتراحات للتحسين
                    </h2>
                    <FormField
                      control={form.control}
                      name="suggestions"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center">
                            <PenLine className="ms-2 h-4 w-4" />
                            بناءً على إجاباتك، ما هي اقتراحاتك لتحسين بيئة العمل؟
                          </FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="اكتب اقتراحاتك هنا..."
                              className="min-h-[120px] text-right"
                              {...field}
                            />
                          </FormControl>
                          <FormDescription>
                             يساعدنا رأيك في تطوير بيئة العمل.
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </section>
                </motion.div>
              )}
            </AnimatePresence>

            <Separator />

            <section className="space-y-4">
              <h2 className="text-xl font-semibold">3. معلومات إضافية</h2>
              <div className="grid md:grid-cols-3 gap-4">
                <FormField
                  control={form.control}
                  name="workPeriod"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center">
                        <CalendarDays className="ms-2 h-4 w-4" />
                        فترة العمل بالشركة
                      </FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        dir="rtl"
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="اختر الفترة" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {workPeriods.map((period) => (
                            <SelectItem key={period} value={period}>
                              {period}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="transfers"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center">
                        <Replace className="ms-2 h-4 w-4" />
                        عدد التنقلات
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          className="text-right"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="ageGroup"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center">
                        <Users className="ms-2 h-4 w-4" />
                        الفئة العمرية
                      </FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        dir="rtl"
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="اختر الفئة" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {ageGroups.map((group) => (
                            <SelectItem key={group} value={group}>
                              {group}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </section>

            <CardFooter className="p-0 pt-8">
              <Button
                type="submit"
                className="w-full text-lg py-6"
                disabled={form.formState.isSubmitting}
              >
                {form.formState.isSubmitting && (
                  <Loader2 className="ms-2 h-5 w-5 animate-spin" />
                )}
                إرسال الاستبيان
              </Button>
            </CardFooter>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
