import {
  NextRequest,
  NextResponse
} from "next/server";

import {
  User,
  CreateUserInput,
  ApiResponse
} from "@/types/user";

import {
  readDatabase,
  writeDatabase
} from "@/lib/db";


/* ======================================
   GET USERS
====================================== */

export async function GET():
Promise<
  NextResponse<
    ApiResponse<User[]>
  >
> {

  try {

    const db =
      await readDatabase();

    return NextResponse.json({
      success: true,
      data: db.users
    });

  } catch {

    return NextResponse.json(
      {
        success: false,
        error:
          "Failed to fetch users"
      },
      {
        status: 500
      }
    );
  }
}


/* ======================================
   CREATE USER
====================================== */

export async function POST(
  request: NextRequest
):
Promise<
  NextResponse<
    ApiResponse<User>
  >
> {

  try {

    const body:
      CreateUserInput =
      await request.json();

    if (
      !body.name ||
      !body.email
    ) {

      return NextResponse.json(
        {
          success: false,
          error:
            "Missing required fields"
        },
        {
          status: 400
        }
      );
    }

    const db =
      await readDatabase();

    const newUser: User = {
      id:
        Date.now().toString(),
      ...body
    };

    db.users.push(newUser);

    await writeDatabase(db);

    return NextResponse.json(
      {
        success: true,
        data: newUser
      },
      {
        status: 201
      }
    );

  } catch {

    return NextResponse.json(
      {
        success: false,
        error:
          "Internal server error"
      },
      {
        status: 500
        }
    );
  }
}