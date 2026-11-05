import {
  createRepository,
  findAllRepositories,
  findRepositoryByProviderAndFullName,
} from "@/server/repositories/repository.repository";

import type { Repository } from "@/server/types/repository.types";
import type { CreateRepositoryInput } from "@/server/validators/repository.validator";

export class RepositoryAlreadyExistsError extends Error {
  constructor() {
    super("Repository already exists");
    this.name = "RepositoryAlreadyExistsError";
  }
}

export async function createRepositoryService(
  input: CreateRepositoryInput,
): Promise<Repository> {
  const existingRepository = await findRepositoryByProviderAndFullName(
    input.provider,
    input.fullName,
  );

  if (existingRepository) {
    throw new RepositoryAlreadyExistsError();
  }

  const now = new Date();

  return createRepository({
    ...input,
    createdAt: now,
    updatedAt: now,
  });
}

export async function getRepositoriesService(): Promise<Repository[]> {
  return findAllRepositories();
}
