import { z } from "zod";

export const repositorySchema = z.object({
  provider: z.enum(["github", "manual"]),

  fullName: z.string().trim().min(1, "Repository name is required"),

  url: z.string().url("Invalid repository URL"),

  defaultBranch: z.string().trim().min(1, "Default branch is required"),
});

export type CreateRepositoryInput = z.infer<typeof repositorySchema>;
