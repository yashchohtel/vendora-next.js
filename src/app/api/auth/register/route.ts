import connectDb from "@/app/lib/connectDB";
import User from "@/app/models/user.model";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {

    try {

        const body: unknown = await req.json();

        if (typeof body !== "object" || body === null || Array.isArray(body)) {
            return NextResponse.json({ message: "Invalid request body" }, { status: 400 });
        }

        const data = body as Record<string, unknown>;
        const name = typeof data.name === "string" ? data.name.trim() : "";
        const email = typeof data.email === "string" ? data.email.trim().toLowerCase() : "";
        const password = typeof data.password === "string" ? data.password : "";

        if (name.length < 2 || name.length > 80) {
            return NextResponse.json({ message: "Name must be 2–80 characters" }, { status: 400 });
        }

        if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return NextResponse.json({ message: "Enter a valid email" }, { status: 400 });
        }

        if ([...password].length < 8 || new TextEncoder().encode(password).length > 72) {
            return NextResponse.json({ message: "Password must be 8–72 bytes" }, { status: 400 });
        }

        await connectDb();

        if (await User.exists({ email })) {
            return NextResponse.json({ message: "Email already registered" }, { status: 409 });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const user = await User.create({ name, email, password: hashedPassword });

        return NextResponse.json(
            {
                user: {
                    id: user._id.toString(),
                    name: user.name,
                    email: user.email,
                    role: user.role,
                },
            },
            { status: 201, headers: { "Cache-Control": "no-store" } }
        );

    } catch (error) {

        if (error instanceof SyntaxError) {
            return NextResponse.json({ message: "Invalid JSON" }, { status: 400 });
        }

        if (typeof error === "object" && error !== null && "code" in error && error.code === 11000) {
            return NextResponse.json({ message: "Email already registered" }, { status: 409 });
        }

        console.error("Registration failed", error);
        return NextResponse.json({ message: "Unable to create account" }, { status: 500 });

    }
};