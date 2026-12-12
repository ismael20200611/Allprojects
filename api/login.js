
import bcrypt from "bcryptjs";
import { SignJWT } from "jose";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ success: false });
  }

  try {
    const { email, password } = req.body || {};

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      email.length > 254 ||
      password.length > 256
    ) {
      return res.status(401).json({ success: false });
    }

    const correctEmail = process.env.LOGIN_EMAIL;
    const passwordHash = process.env.LOGIN_PASSWORD_HASH;
    const secret = process.env.SESSION_SECRET;

    if (!correctEmail || !passwordHash || !secret) {
      return res.status(500).json({ success: false });
    }

    const emailMatch =
      email.trim().toLowerCase() === correctEmail.trim().toLowerCase();

    const passwordMatch = await bcrypt.compare(password, passwordHash);

    if (!emailMatch || !passwordMatch) {
      return res.status(401).json({
        success: false,
        message: "Incorrect credentials"
      });
    }

    const secretKey = new TextEncoder().encode(secret);

    const token = await new SignJWT({ authenticated: true })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("12h")
      .sign(secretKey);

    res.setHeader("Set-Cookie",
      `private_session=${token}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=43200`
    );

    return res.status(200).json({ success: true });

  } catch (error) {
    return res.status(500).json({ success: false });
  }
}
