import type { ObjectId } from "mongodb";

export const ACTIVITY_TYPES = [
  "commit",
  "pull_request",
  "document",
  "architecture_decision",
  "issue_discussion",
] as const;

export type ActivityType = (typeof ACTIVITY_TYPES)[number];

export type ActivitySource = "github" | "manual";

export interface Activity {
  _id?: ObjectId;
  repositoryId: ObjectId;

  type: ActivityType;
  source: ActivitySource;
  externalId?: string;

  title: string;
  content: string;
  url?: string;
  author: string;

  occurredAt: Date;
  ingestedAt: Date;

  metadata: Record<string, unknown>;
}
