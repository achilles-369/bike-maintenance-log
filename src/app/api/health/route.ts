import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(
    {
      error: "not found",
    },
    {
      status: 404,
      headers: {
        "bike": "ZX10R",
        "X-Learning": "HTTP-Header",
      },
    },
  );
}