
import { jwtVerify } from "jose";

export default async function middleware(request) {
  const cookie = request.cookies.get("private_session");

  if (!cookie) {
    return Response.redirect(new URL("/", request.url));
  }

  try {
    const secret = process.env.SESSION_SECRET;

    if (!secret) {
      throw new Error("Missing secret");
    }

    const secretKey = new TextEncoder().encode(secret);

    const { payload } = await jwtVerify(cookie.value, secretKey);

    if (payload.authenticated !== true) {
      throw new Error("Invalid session");
    }

    return;

  } catch {
    const response = Response.redirect(
      new URL("/", request.url)
    );

    response.headers.append(
      "Set-Cookie",
      "private_session=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0"
    );

    return response;
  }
}

export const config = {
  matcher: ["/home.html"]
};
