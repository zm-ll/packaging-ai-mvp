import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

const cookieName = "packaging_admin_session";

function secret() {
  return process.env.AUTH_SECRET || "local-packaging-mvp-secret";
}

function sign(value: string) {
  return crypto.createHmac("sha256", secret()).update(value).digest("hex");
}

export function verifyPassword(password: string) {
  const adminPassword = process.env.ADMIN_PASSWORD || (process.env.NODE_ENV === "production" ? "" : "admin123");
  return Boolean(adminPassword) && password === adminPassword;
}

export function createSessionResponse() {
  const value = `admin.${sign("admin")}`;
  const response = NextResponse.json({ ok: true });
  response.cookies.set(cookieName, value, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7
  });
  return response;
}

export function clearSessionResponse() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(cookieName, "", { path: "/", maxAge: 0 });
  return response;
}

export function isAdminCookie(value?: string) {
  return value === `admin.${sign("admin")}`;
}

export function isAdminRequest(request: NextRequest) {
  return isAdminCookie(request.cookies.get(cookieName)?.value);
}

export async function isAdminPage() {
  const cookieStore = await cookies();
  return isAdminCookie(cookieStore.get(cookieName)?.value);
}
