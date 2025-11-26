import { hash } from "bcryptjs";
import clientPromise from "@/lib/mongodb"; // ✅ fixed path

export async function POST(req) {
  try {
    const { name, email, password } = await req.json();

    const client = await clientPromise;
    const db = client.db("travelDB");

    const existing = await db.collection("users").findOne({ email });

    if (existing) {
      return new Response(JSON.stringify({ error: "User already exists" }), {
        status: 400
      });
    }

    const hashedPassword = await hash(password, 12);

    await db.collection("users").insertOne({
      name,
      email,
      password: hashedPassword,
      createdAt: new Date()
    });

    return new Response(JSON.stringify({ message: "User registered successfully" }));
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500
    });
  }
}
