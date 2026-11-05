import type { ObjectId } from "mongodb";

export type RepositoryProvider = "github" | "manual";

export interface Repository {
  _id?: ObjectId;

  provider: RepositoryProvider;
  fullName: string;
  url: string;
  defaultBranch: string;

  createdAt: Date;
  updatedAt: Date;
}
