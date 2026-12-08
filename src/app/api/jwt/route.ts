import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export async function GET() {
  const token = jwt.sign(
    {
      userId: 1,
      name: "test-user",
    },
    "my-secret-key",
    {
      expiresIn: "1h",
    },
  );

  return NextResponse.json({
    token,
  });
}
