import { ObjectId, type Collection } from "mongodb";

import clientPromise from "@/lib/db";
import type {
  Repository,
  RepositoryProvider,
} from "@/server/types/repository.types";

async function getRepositoriesCollection(): Promise<Collection<Repository>> {
  const client = await clientPromise;

  return client.db("devflow").collection<Repository>("repositories");
}

export async function createRepository(
  repository: Omit<Repository, "_id">,
): Promise<Repository> {
  const collection = await getRepositoriesCollection();

  const result = await collection.insertOne(repository);

  return {
    ...repository,
    _id: result.insertedId,
  };
}

export async function findRepositoryById(
  id: ObjectId,
): Promise<Repository | null> {
  const collection = await getRepositoriesCollection();

  return collection.findOne({ _id: id });
}

export async function findRepositoryByProviderAndFullName(
  provider: RepositoryProvider,
  fullName: string,
): Promise<Repository | null> {
  const collection = await getRepositoriesCollection();

  return collection.findOne({ provider, fullName });
}

export async function findAllRepositories(): Promise<Repository[]> {
  const collection = await getRepositoriesCollection();

  return collection.find({}).sort({ createdAt: -1 }).toArray();
}
