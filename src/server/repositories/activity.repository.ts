import type { Collection, Filter } from "mongodb";

import clientPromise from "@/lib/db";
import type { Activity } from "@/server/types/activity.types";

async function getActivitiesCollection(): Promise<Collection<Activity>> {
  const client = await clientPromise;

  return client.db("devflow").collection<Activity>("activities");
}

export async function createActivity(
  activity: Omit<Activity, "_id">,
): Promise<Activity> {
  const collection = await getActivitiesCollection();

  const result = await collection.insertOne(activity);

  return {
    ...activity,
    _id: result.insertedId,
  };
}

export async function findAllActivities(
  filters: {
    repositoryId?: Activity["repositoryId"];
    type?: Activity["type"];
    page?: number;
    limit?: number;
  } = {},
): Promise<{ activities: Activity[]; total: number }> {
  const collection = await getActivitiesCollection();

  const query: Filter<Activity> = {};

  if (filters.repositoryId) {
    query.repositoryId = filters.repositoryId;
  }

  if (filters.type) {
    query.type = filters.type;
  }

  const page = filters.page ?? 1;
  const limit = filters.limit ?? 10;
  const skip = (page - 1) * limit;

  const [activities, total] = await Promise.all([
    collection
      .find(query)
      .sort({ occurredAt: -1 })
      .skip(skip)
      .limit(limit)
      .toArray(),
    collection.countDocuments(query),
  ]);

  return { activities, total };
}
