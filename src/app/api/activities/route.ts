import { NextResponse } from "next/server";

import { activitySchema } from "@/server/validators/activity.validator";
import {
  createActivityService,
  getActivitiesService,
  InvalidActivityTypeError,
  InvalidRepositoryIdError,
  RepositoryNotFoundError,
} from "@/server/services/activity.service";

export async function POST(request: Request) {
  let body: unknown;

  // 1. Parse the incoming JSON request.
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

  // 2. Validate the request using Zod.
  const validation = activitySchema.safeParse(body);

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

  // 3. Execute the business logic and persist the activity.
  try {
    const activity = await createActivityService(validation.data);

    return NextResponse.json(
      {
        success: true,
        message: "Activity created successfully",
        data: activity,
      },
      { status: 201 },
    );
  } catch (error) {
    if (error instanceof InvalidRepositoryIdError) {
      return NextResponse.json(
        {
          success: false,
          message: error.message,
        },
        { status: 400 },
      );
    }

    if (error instanceof RepositoryNotFoundError) {
      return NextResponse.json(
        {
          success: false,
          message: error.message,
        },
        { status: 404 },
      );
    }

    console.error("Failed to create activity:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create activity",
      },
      { status: 500 },
    );
  }
}

export async function GET(request: Request) {
  const searchParams = new URL(request.url).searchParams;

  const repositoryId = searchParams.get("repositoryId") ?? undefined;
  const type = searchParams.get("type") ?? undefined;

  const pageParam = searchParams.get("page");
  const limitParam = searchParams.get("limit");

  const page = pageParam === null ? 1 : Number(pageParam);
  const limit = limitParam === null ? 10 : Number(limitParam);

  if (
    !Number.isInteger(page) ||
    page < 1 ||
    !Number.isInteger(limit) ||
    limit < 1 ||
    limit > 100
  ) {
    return NextResponse.json(
      {
        success: false,
        message: "Invalid pagination parameters",
        errors: {
          page: "Page must be a positive integer",
          limit: "Limit must be an integer between 1 and 100",
        },
      },
      { status: 400 },
    );
  }

  try {
    const result = await getActivitiesService({
      repositoryId,
      type,
      page,
      limit,
    });

    return NextResponse.json({
      success: true,
      data: result.activities,
      pagination: {
        page,
        limit,
        total: result.total,
        totalPages: Math.ceil(result.total / limit),
        hasNextPage: page * limit < result.total,
        hasPreviousPage: page > 1,
      },
    });
  } catch (error: unknown) {
    if (
      error instanceof InvalidRepositoryIdError ||
      error instanceof InvalidActivityTypeError
    ) {
      return NextResponse.json(
        {
          success: false,
          message: error.message,
        },
        { status: 400 },
      );
    }

    console.error("Failed to fetch activities:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch activities",
      },
      { status: 500 },
    );
  }
}
