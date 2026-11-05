import { MongoServerError } from "mongodb";
import { NextResponse } from "next/server";

import {
  createRepositoryService,
  getRepositoriesService,
  RepositoryAlreadyExistsError,
} from "@/server/services/repository.service";
import { repositorySchema } from "@/server/validators/repository.validator";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Invalid JSON request body",
      },
      { status: 400 },
    );
  }

  const validation = repositorySchema.safeParse(body);

  if (!validation.success) {
    return NextResponse.json(
      {
        success: false,
        message: "Validation failed",
        errors: validation.error.flatten(),
      },
      { status: 400 },
    );
  }

  try {
    const repository = await createRepositoryService(validation.data);

    return NextResponse.json(
      {
        success: true,
        message: "Repository created successfully",
        data: repository,
      },
      { status: 201 },
    );
  } catch (error: unknown) {
    if (error instanceof RepositoryAlreadyExistsError) {
      return NextResponse.json(
        {
          success: false,
          message: error.message,
        },
        { status: 409 },
      );
    }

    if (error instanceof MongoServerError && error.code === 11000) {
      return NextResponse.json(
        {
          success: false,
          message: "Repository already exists",
        },
        { status: 409 },
      );
    }

    console.error("Failed to create repository:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create repository",
      },
      { status: 500 },
    );
  }
}

export async function GET() {
  try {
    const repositories = await getRepositoriesService();

    return NextResponse.json({
      success: true,
      data: repositories,
    });
  } catch (error) {
    console.error("Failed to fetch repositories:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch repositories",
      },
      { status: 500 },
    );
  }
}
