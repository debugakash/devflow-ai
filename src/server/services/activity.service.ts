import { ObjectId } from "mongodb";

import { findRepositoryById } from "@/server/repositories/repository.repository";
import {
  createActivity,
  findAllActivities,
} from "@/server/repositories/activity.repository";
import { ACTIVITY_TYPES } from "@/server/types/activity.types";
import type { Activity, ActivityType } from "@/server/types/activity.types";
import type { CreateActivityInput } from "@/server/validators/activity.validator";

export class InvalidRepositoryIdError extends Error {
  constructor() {
    super("Invalid repository ID");
    this.name = "InvalidRepositoryIdError";
  }
}

export class RepositoryNotFoundError extends Error {
  constructor() {
    super("Repository not found");
    this.name = "RepositoryNotFoundError";
  }
}

export class InvalidActivityTypeError extends Error {
  constructor() {
    super("Invalid activity type");
    this.name = "InvalidActivityTypeError";
  }
}

export async function createActivityService(
  input: CreateActivityInput,
): Promise<Activity> {
  if (!ObjectId.isValid(input.repositoryId)) {
    throw new InvalidRepositoryIdError();
  }

  const repositoryId = new ObjectId(input.repositoryId);
  const repository = await findRepositoryById(repositoryId);

  if (!repository) {
    throw new RepositoryNotFoundError();
  }

  const activity: Omit<Activity, "_id"> = {
    ...input,
    repositoryId,
    ingestedAt: new Date(),
  };

  return createActivity(activity);
}

export async function getActivitiesService(
  filters: {
    repositoryId?: string;
    type?: string;
    page?: number;
    limit?: number;
  } = {},
): Promise<{ activities: Activity[]; total: number }> {
  let repositoryId: ObjectId | undefined;

  if (filters.repositoryId) {
    if (!ObjectId.isValid(filters.repositoryId)) {
      throw new InvalidRepositoryIdError();
    }

    repositoryId = new ObjectId(filters.repositoryId);
  }

  if (filters.type && !ACTIVITY_TYPES.includes(filters.type as ActivityType)) {
    throw new InvalidActivityTypeError();
  }

  return findAllActivities({
    ...(repositoryId ? { repositoryId } : {}),
    ...(filters.type ? { type: filters.type as ActivityType } : {}),
    page: filters.page,
    limit: filters.limit,
  });
}
