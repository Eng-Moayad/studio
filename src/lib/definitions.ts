import { z } from "zod";

const satisfactionQuestionSchema = z.object({
  answer: z.enum(["yes", "no"], {
    errorMap: () => ({ message: "يرجى تحديد نعم أو لا." }),
  }),
  level: z.string({ required_error: "يرجى تحديد مستوى الرضا." }).min(1, "يرجى تحديد مستوى الرضا."),
});

export const surveySchema = z.object({
  // name field is removed
  department: z.string().min(1, "القسم مطلوب."),
  jobTitle: z.string().min(1, "المسمى الوظيفي مطلوب."),

  satisfaction: z.object({
    workEnvironment: satisfactionQuestionSchema,
    workload: satisfactionQuestionSchema,
    recognition: satisfactionQuestionSchema,
  }),

  workPeriod: z.string().min(1, "يرجى تحديد فترة العمل."),
  workLocationRatio: z.string({ required_error: "يرجى تحديد نسبة العمل." }).min(1, "يرجى تحديد نسبة العمل."),
  ageGroup: z.string().min(1, "يرجى تحديد الفئة العمرية."),
  managementDepartment: z.string({ required_error: "يرجى تحديد الإدارة/القسم." }).min(1, "يرجى تحديد الإدارة/القسم."),

  suggestions: z.string().optional(),
});

export type SurveyData = z.infer<typeof surveySchema>;
