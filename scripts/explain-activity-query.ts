import dotenv from "dotenv";
import { MongoClient, ObjectId } from "mongodb";

dotenv.config({ path: ".env.local" });

async function main() {
  const uri = process.env.MONGODB_URI;
  const repositoryId = process.env.REPOSITORY_ID;

  if (!uri) {
    throw new Error("MONGODB_URI is not configured");
  }

  if (!repositoryId || !ObjectId.isValid(repositoryId)) {
    throw new Error("A valid REPOSITORY_ID is required");
  }

  const client = new MongoClient(uri);

  try {
    await client.connect();

    const collection = client.db("devflow").collection("activities");

    const id = new ObjectId(repositoryId);

    const queries = [
      {
        label: "Repository activities",
        filter: { repositoryId: id },
      },
      {
        label: "Repository activities filtered by type",
        filter: { repositoryId: id, type: "commit" },
      },
      {
        label: "All activities (dashboard feed)",
        filter: {},
      },
    ];

    for (const query of queries) {
      const explain = await collection
        .find(query.filter)
        .sort({ occurredAt: -1 })
        .skip(0)
        .limit(10)
        .explain("executionStats");

      console.log(`\n========== ${query.label} ==========`);

      console.log(
        JSON.stringify(
          {
            winningPlan: explain.queryPlanner.winningPlan,
            executionStats: {
              executionSuccess: explain.executionStats.executionSuccess,
              nReturned: explain.executionStats.nReturned,
              totalKeysExamined: explain.executionStats.totalKeysExamined,
              totalDocsExamined: explain.executionStats.totalDocsExamined,
              executionTimeMillis: explain.executionStats.executionTimeMillis,
            },
          },
          null,
          2,
        ),
      );
    }
  } finally {
    await client.close();
  }
}

main().catch((error: unknown) => {
  console.error("Query analysis failed:", error);
  process.exitCode = 1;
});
