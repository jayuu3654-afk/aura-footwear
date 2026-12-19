import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { contactSchema } from "@/lib/validators";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Please fill all fields" },
        { status: 400 }
      );
    }

    await db.contactMessage.create({
      data: {
        name: parsed.data.name.trim(),
        email: parsed.data.email.toLowerCase(),
        subject: parsed.data.subject.trim(),
        message: parsed.data.message.trim(),
      },
    });

    return NextResponse.json({ ok: true, message: "Message received. Our studio team will reply shortly." });
  } catch (err) {
    console.error("Contact error:", err);
    return NextResponse.json({ error: "Could not send message" }, { status: 500 });
  }
}
