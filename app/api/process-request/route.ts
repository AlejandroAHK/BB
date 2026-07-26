import { NextResponse } from "next/server";
import { processRequest } from "@/services/aiProcessor";
import type { IndustryType } from "@/types";

const validIndustries = new Set<IndustryType>([
  "Manufacturing",
  "Logistics",
]);

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      industry?: IndustryType;
      message?: string;
    };

    if (!body.industry || !validIndustries.has(body.industry)) {
      return NextResponse.json(
        { error: "Choose a valid industry mode." },
        { status: 400 },
      );
    }

    if (!body.message || body.message.trim().length < 20) {
      return NextResponse.json(
        { error: "The request text is too short to process." },
        { status: 400 },
      );
    }

    if (body.message.length > 50_000) {
      return NextResponse.json(
        { error: "The request text exceeds the demo limit." },
        { status: 413 },
      );
    }

    const data = await processRequest(body.industry, body.message.trim());
    return NextResponse.json({ data });
  } catch {
    return NextResponse.json(
      { error: "The request could not be processed." },
      { status: 500 },
    );
  }
}
