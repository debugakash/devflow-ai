import clientPromise from "@/lib/db";

export async function ensureDatabaseIndexes(): Promise<void> {
  const client = await clientPromise;
  const db = client.db("devflow");

  await Promise.all([
    db
      .collection("activities")
      .createIndex(
        { repositoryId: 1, occurredAt: -1 },
        { name: "activities_repository_occurredAt" },
      ),

    db
      .collection("activities")
      .createIndex(
        { repositoryId: 1, type: 1, occurredAt: -1 },
        { name: "activities_repository_type_occurredAt" },
      ),
  ]);
}
