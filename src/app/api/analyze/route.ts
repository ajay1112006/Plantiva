import { NextRequest, NextResponse } from "next/server";
import { analyzePlantImage } from "@/lib/gemini";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("image") as File;

    if (!file) {
      return NextResponse.json({ error: "No image provided" }, { status: 400 });
    }

    // Convert file to base64
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const base64 = buffer.toString("base64");

    const diagnosis = await analyzePlantImage(base64);

    return NextResponse.json({ diagnosis });
  } catch (error: any) {
    console.error("Analysis Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to analyze image" },
      { status: 500 }
    );
  }
}

// Limit payload size to 10MB
export const config = {
  api: {
    bodyParser: false,
  },
};
