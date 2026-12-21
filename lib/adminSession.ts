import { cookies } from "next/headers";
import { COOKIE, verifySession } from "./adminAuth";

export async function isAdminSession() {
  return verifySession(cookies().get(COOKIE)?.value);
}
