import { env } from "../config/env.js";

export const authCookieOptions = () => ({
  httpOnly: true,

  secure: env.NODE_ENV === "production",

  sameSite: env.COOKIE_SAME_SITE,

  path: "/",

  maxAge: 24 * 60 * 60 * 1000
});

export const csrfCookieOptions = () => ({
  httpOnly: false,

  secure: env.NODE_ENV === "production",

  sameSite: env.COOKIE_SAME_SITE,

  path: "/",

  maxAge: 24 * 60 * 60 * 1000
});