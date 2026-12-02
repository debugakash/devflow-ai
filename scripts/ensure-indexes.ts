import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

import { MongoClient } from "mongodb";

async function main(): Promise<void> {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("MONGODB_URI is not configured");
  }

  const client = new MongoClient(uri);

  try {
    await client.connect();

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

      db
        .collection("activities")
        .createIndex({ occurredAt: -1 }, { name: "activities_occurredAt" }),

      db.collection("repositories").createIndex(
        { provider: 1, fullName: 1 },
        {
          name: "repositories_provider_fullName_unique",
          unique: true,
        },
      ),
    ]);

    console.log("Database indexes created successfully");
  } finally {
    await client.close();
  }
}

main().catch((error: unknown) => {
  console.error("Failed to create database indexes:", error);
  process.exitCode = 1;
});
