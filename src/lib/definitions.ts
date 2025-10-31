import { z } from "zod";

const satisfactionQuestionSchema = z.object({
  answer: z.enum(["yes", "no"], {
    errorMap: () => ({ message: "يرجى تحديد نعم أو لا." }),
  }),
  level: z.string({ required_error: "يرجى تحديد مستوى الرضا." }).min(1, "يرجى تحديد مستوى الرضا."),
});

export const surveySchema = z.object({
  name: z.string().min(1, "الاسم الكامل مطلوب."),
  department: z.string().min(1, "القسم مطلوب."),
  jobTitle: z.string().min(1, "المسمى الوظيفي مطلوب."),

  satisfaction: z.object({
    workEnvironment: satisfactionQuestionSchema,
    workload: satisfactionQuestionSchema,
    recognition: satisfactionQuestionSchema,
  }),

  workPeriod: z.string().min(1, "يرجى تحديد فترة العمل."),
  transfers: z.coerce.number({invalid_type_error: "الرجاء إدخال رقم."}).min(0, "يجب أن يكون عدد التنقلات 0 أو أكثر."),
  ageGroup: z.string().min(1, "يرجى تحديد الفئة العمرية."),

  suggestions: z.string().optional(),
});

export type SurveyData = z.infer<typeof surveySchema>;
