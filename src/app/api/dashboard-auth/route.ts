import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const COOKIE_NAME = "vt_dash_key";

export async function GET() {
  const requiredKey = process.env.DASHBOARD_KEY?.trim();
  if (!requiredKey) {
    return NextResponse.json({
      protected: false,
      authorized: true,
    });
  }

  const cookieStore = await cookies();
  const provided = cookieStore.get(COOKIE_NAME)?.value;
  return NextResponse.json({
    protected: true,
    authorized: provided === requiredKey,
  });
}

export async function POST(request: Request) {
  const requiredKey = process.env.DASHBOARD_KEY?.trim();
  if (!requiredKey) {
    return NextResponse.json({ ok: true, authorized: true });
  }

  try {
    const body = (await request.json()) as { key?: string };
    if (!body.key || body.key !== requiredKey) {
      return NextResponse.json(
        { ok: false, error: "Mã quản trị không đúng." },
        { status: 401 }
      );
    }

    const res = NextResponse.json({ ok: true, authorized: true });
    res.cookies.set(COOKIE_NAME, requiredKey, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ ok: false, error: "Yêu cầu không hợp lệ." }, { status: 400 });
  }
}
