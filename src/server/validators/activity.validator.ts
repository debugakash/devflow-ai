import { z } from "zod";

import { ACTIVITY_TYPES } from "@/server/types/activity.types";

export const activitySchema = z.object({
  repositoryId: z.string().min(1, "Repository ID is required"),

  type: z.enum(ACTIVITY_TYPES),
  source: z.enum(["github", "manual"]),

  externalId: z.string().optional(),

  title: z.string().trim().min(1, "Title is required"),
  content: z.string().trim().min(1, "Content is required"),
  url: z.string().url("Invalid URL").optional(),
  author: z.string().trim().min(1, "Author is required"),

  occurredAt: z.coerce.date(),

  metadata: z.record(z.string(), z.unknown()),
});

export type CreateActivityInput = z.infer<typeof activitySchema>;
