import { NextResponse } from "next/server";
import { signJwt } from "@/lib/jwt";
import { getUserByUsernamePassword } from "@/lib/db";

export async function POST(req: Request) {
  const { username, password } = await req.json();
  const user = await getUserByUsernamePassword(username, password);
  if (!user)
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });

  const token = signJwt(user);

  const response = NextResponse.json({ message: "Logged in" });
  response.cookies.set("token", token, { httpOnly: true, path: "/" });
  return response;
}
