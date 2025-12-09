import jwt, { JwtPayload } from "jsonwebtoken";
import { User } from "./types";
import { getUserById } from "./db";

const SECRET = "supersecret";

export const signJwt = (user: User) => {
  return jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    SECRET,
    { expiresIn: "1h" }
  );
};

export function verifyJwt(token: string): User | null {
  try {
    const data = jwt.verify(token, SECRET) as any;
    if (data) {
      const user = getUserById(data.id);
      if (!user) {
        return null;
      }
      return user;
    }
    return null;
  } catch (ex) {
    return null;
  }
}
