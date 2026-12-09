import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  checkRateLimit,
  constantTimeEqual,
  getClientIp,
  signDashboardToken,
  verifyDashboardToken,
} from "@/lib/security";

const COOKIE_NAME = "vt_dash_key";

export async function GET() {
  const requiredKey = process.env.DASHBOARD_KEY?.trim();
  if (!requiredKey) {
    return NextResponse.json(
      { protected: false, authorized: true },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  return NextResponse.json(
    {
      protected: true,
      authorized: verifyDashboardToken(token, requiredKey),
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(request: Request) {
  const requiredKey = process.env.DASHBOARD_KEY?.trim();
  if (!requiredKey) {
    return NextResponse.json({ ok: true, authorized: true });
  }

  const ip = getClientIp(request);
  const limit = checkRateLimit(`auth:${ip}`, 8, 5 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: `Thử sai quá nhiều lần. Vui lòng thử lại sau ${limit.retryAfterSec} giây.`,
      },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
    );
  }

  try {
    const raw = await request.text();
    if (raw.length > 512) {
      return NextResponse.json({ ok: false, error: "Payload quá lớn." }, { status: 413 });
    }
    const body = JSON.parse(raw) as { key?: unknown };
    if (typeof body.key !== "string" || !constantTimeEqual(body.key, requiredKey)) {
      return NextResponse.json(
        { ok: false, error: "Mã quản trị không đúng." },
        { status: 401 }
      );
    }

    const res = NextResponse.json({ ok: true, authorized: true });
    res.cookies.set(COOKIE_NAME, signDashboardToken(requiredKey), {
      httpOnly: true,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ ok: false, error: "Yêu cầu không hợp lệ." }, { status: 400 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(COOKIE_NAME);
  return res;
}
