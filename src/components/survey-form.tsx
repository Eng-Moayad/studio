"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { AnimatePresence, motion } from "framer-motion";
import type { z } from "zod";
import {
  Building,
  Briefcase,
  PenLine,
  Loader2,
  CalendarDays,
  Users,
  Home,
  Laptop,
  Globe,
  HardHat,
  Car,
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
  SelectGroup,
  SelectLabel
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

const workLocationRatios = [
  { value: "full_office", label: "داخل المكتب بالكامل", icon: Building },
  { value: "mostly_office", label: "غالبًا داخل المكتب (أكثر من 70 %)", icon: Laptop },
  { value: "balanced", label: "متوازن (50 % داخل / 50 % خارج)", icon: Home },
  { value: "mostly_remote", label: "غالبًا خارج المكتب", icon: Globe },
  { value: "full_field", label: "ميداني بالكامل", icon: Car },
];

const departments = [
  {
    management: "1️⃣ إدارة الجودة",
    sections: ["قسم الجودة والمختبرات (أسفلت)"],
  },
  {
    management: "2️⃣ إدارة السلامة والصحة المهنية",
    sections: ["(بدون أقسام فرعية – تشمل جميع أنشطة السلامة والمواقع)"],
  },
  {
    management: "3️⃣ إدارة المشاريع",
    sections: ["قسم المشرفين", "قسم الطوارئ والصيانة", "قسم التخطيط"],
  },
  {
    management: "4️⃣ إدارة الموارد البشرية",
    sections: ["قسم شؤون الموظفين (اختياري إن وجد)"],
  },
  {
    management: "5️⃣ الإدارة المالية",
    sections: ["قسم المشتريات", "قسم المستودع"],
  },
  {
    management: "6️⃣ إدارة نظم المعلومات الإدارية (IT)",
    sections: ["(قسم مستقل يشرف على الأنظمة والدعم الفني)"],
  },
];

type SurveyFormValues = z.infer<typeof surveySchema>;

export function SurveyForm({ onSuccess }: { onSuccess: () => void }) {
  const { toast } = useToast();
  const form = useForm<SurveyFormValues>({
    resolver: zodResolver(surveySchema),
    defaultValues: {
      department: "",
      jobTitle: "",
      satisfaction: {
        workEnvironment: { answer: undefined, level: undefined },
        workload: { answer: undefined, level: undefined },
        recognition: { answer: undefined, level: undefined },
      },
      workPeriod: "",
      workLocationRatio: undefined,
      ageGroup: "",
      managementDepartment: "",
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
    <Card className="w-full max-w-3xl shadow-2xl shadow-primary/20 bg-card/80 backdrop-blur-sm border-primary/20">
      <CardHeader className="text-center">
        <CardTitle className="text-3xl font-bold tracking-tight text-white">
          قياس الرضا الوظيفي النموذج الاولي 2025
        </CardTitle>
        <CardDescription className="text-lg text-gray-300">
          استبيان الرضا الوظيفي
        </CardDescription>
        <div className="pt-4 text-sm text-gray-300 max-w-xl mx-auto">
          <p>
            يهدف هذا الاستبيان إلى قياس مستوى الرضا الوظيفي في الشركة.
            ولضمان السرية والقياس الصحيح للرضا، لن يتم جمع أي معلومات شخصية مثل الاسم أو رقم الهوية.
            هذا النموذج مخصص فقط للتحليل الداخلي وتحسين بيئة العمل.
          </p>
        </div>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-white">1. معلومات الموظف</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="department"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center text-white">
                        <Building className="ms-2 h-4 w-4" />
                        القسم
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="مثال: الموارد البشرية"
                          className="text-right bg-input text-white"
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
                      <FormLabel className="flex items-center text-white">
                        <Briefcase className="ms-2 h-4 w-4" />
                        المسمى الوظيفي
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="مثال: مدير مشروع"
                          className="text-right bg-input text-white"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                  control={form.control}
                  name="managementDepartment"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center text-white">
                        <HardHat className="ms-2 h-4 w-4" />
                        الإدارة / القسم
                      </FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        dir="rtl"
                      >
                        <FormControl>
                          <SelectTrigger className="bg-input text-white">
                            <SelectValue placeholder="اختر الإدارة والقسم التابع له" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="bg-input border-border text-white">
                          {departments.map((dep) => (
                            <SelectGroup key={dep.management}>
                              <SelectLabel className="!font-bold">{dep.management}</SelectLabel>
                              <SelectItem value={dep.management}>{dep.management}</SelectItem>
                              {dep.sections.map((section) => (
                                <SelectItem key={section} value={`${dep.management} - ${section}`}>
                                  {section}
                                </SelectItem>
                              ))}
                            </SelectGroup>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
            </section>
            <Separator />

            <section className="space-y-6">
              <h2 className="text-xl font-semibold text-white">2. الرضا الوظيفي</h2>
              {satisfactionQuestions.map((q, index) => (
                <FormField
                  key={q.id}
                  control={form.control}
                  name={`satisfaction.${q.id}`}
                  render={({ field }) => (
                    <FormItem className="space-y-3 rounded-lg border p-4 border-primary/30">
                      <FormLabel className="text-base text-white">{`${index + 1}. ${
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
                                      <RadioGroupItem value="yes" className="border-gray-300 text-green-500 bg-white" />
                                    </FormControl>
                                    <FormLabel className={`font-normal text-white transition-colors ${answerField.value === 'yes' ? 'text-green-400' : ''}`}>
                                      نعم
                                    </FormLabel>
                                  </FormItem>
                                  <FormItem className="flex items-center space-x-2 space-x-reverse">
                                    <FormControl>
                                      <RadioGroupItem value="no" className="border-gray-300 text-primary-foreground bg-white" />
                                    </FormControl>
                                    <FormLabel className={`font-normal text-white transition-colors ${answerField.value === 'no' ? 'text-green-400' : ''}`}>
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
                                  <SelectTrigger className="bg-input text-white">
                                    <SelectValue placeholder="اختر مستوى الرضا" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent className="bg-input border-border text-white">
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
                    <h2 className="text-xl font-semibold text-white">
                      اقتراحات للتحسين
                    </h2>
                    <FormField
                      control={form.control}
                      name="suggestions"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center text-white">
                            <PenLine className="ms-2 h-4 w-4" />
                            بناءً على إجاباتك، ما هي اقتراحاتك لتحسين بيئة العمل؟
                          </FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="اكتب اقتراحاتك هنا..."
                              className="min-h-[120px] text-right bg-input text-white"
                              {...field}
                            />
                          </FormControl>
                          <FormDescription className="text-gray-400">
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
              <h2 className="text-xl font-semibold text-white">3. معلومات إضافية</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="workPeriod"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center text-white">
                        <CalendarDays className="ms-2 h-4 w-4" />
                        فترة العمل بالشركة
                      </FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        dir="rtl"
                      >
                        <FormControl>
                          <SelectTrigger className="bg-input text-white">
                            <SelectValue placeholder="اختر الفترة" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="bg-input border-border text-white">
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
                  name="ageGroup"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center text-white">
                        <Users className="ms-2 h-4 w-4" />
                        الفئة العمرية
                      </FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        dir="rtl"
                      >
                        <FormControl>
                          <SelectTrigger className="bg-input text-white">
                            <SelectValue placeholder="اختر الفئة" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="bg-input border-border text-white">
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
                <FormField
                  control={form.control}
                  name="workLocationRatio"
                  render={({ field }) => (
                    <FormItem className="space-y-3 rounded-lg border p-4 border-primary/30">
                       <FormLabel className="text-base text-white">نسبة العمل داخل المكتب وخارجه:</FormLabel>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"
                          >
                            {workLocationRatios.map((ratio) => (
                              <FormItem key={ratio.value}>
                                <FormControl>
                                  <RadioGroupItem value={ratio.value} className="sr-only" />
                                </FormControl>
                                <FormLabel className={`flex flex-col items-center justify-center p-4 rounded-md cursor-pointer border-2 transition-colors ${field.value === ratio.value ? 'border-primary bg-primary/20' : 'border-gray-600 bg-transparent hover:bg-primary/10'}`}>
                                  <ratio.icon className="h-8 w-8 mb-2 text-white" />
                                  <span className="text-center text-sm text-white">{ratio.label}</span>
                                </FormLabel>
                              </FormItem>
                            ))}
                          </RadioGroup>
                        </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
            </section>

            <CardFooter className="flex-col p-0 pt-8">
              <Button
                type="submit"
                className="w-full text-lg py-6 bg-primary text-primary-foreground hover:bg-primary/90 font-bold"
                disabled={form.formState.isSubmitting}
              >
                {form.formState.isSubmitting && (
                  <Loader2 className="ms-2 h-5 w-5 animate-spin" />
                )}
                إرسال الاستبيان
              </Button>
              <p className="text-xs text-gray-400 mt-4">
                تصميم مسؤول الجودة مؤيد عام 2025
              </p>
            </CardFooter>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
