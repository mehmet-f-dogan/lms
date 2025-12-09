import { cookies } from "next/headers";
import { verifyJwt } from "@/lib/jwt";
import { User } from "@/lib/types";

export async function getUserFromCookies(): Promise<User | null> {
  const cookieStore = cookies();
  const token = (await cookieStore).get("token")?.value;

  if (!token) return null;

  return verifyJwt(token);
}
