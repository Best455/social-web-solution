import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
function key() { const value = process.env.SESSION_SECRET; if (!value || value.length < 32) throw new Error("SESSION_SECRET must contain 32+ characters."); return new TextEncoder().encode(value); }
export async function setSession(id: string, role: "admin" | "user" | "tenant") { const token = await new SignJWT({ role }).setProtectedHeader({ alg: "HS256" }).setSubject(id).setIssuedAt().setExpirationTime("12h").sign(key()); (await cookies()).set("sws_session", token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 43200 }); }
export async function getSession() { const token = (await cookies()).get("sws_session")?.value; if (!token) return null; try { const { payload } = await jwtVerify(token, key()); return { id: String(payload.sub || ""), role: String(payload.role || "") }; } catch { return null; } }
export async function clearSession() { (await cookies()).delete("sws_session"); }
