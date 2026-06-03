import { NextResponse } from "next/server";

const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:6000";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    console.log({BACKEND_URL})
    const apiResponse = await fetch(`${BACKEND_URL}/ask`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    const data = await apiResponse.json();

    return NextResponse.json(data, { status: apiResponse.status });
  } catch (err: any) {
    console.log(err);
    return NextResponse.json({
      error: "Some error occured",
    });
  }
}
