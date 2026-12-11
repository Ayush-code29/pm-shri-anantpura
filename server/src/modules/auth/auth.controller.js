import { asyncHandler } from "../../utils/asyncHandler.js";

import { ApiResponse } from "../../utils/ApiResponse.js";

import { env } from "../../config/env.js";

import {
  authCookieOptions,
  csrfCookieOptions
} from "../../utils/cookies.js";

import { loginAdmin } from "./auth.service.js";

export const login = asyncHandler(
  async (req, res) => {
    const { token, csrfToken } = await loginAdmin(
      req.body.password
    );

    res.cookie(
      env.COOKIE_NAME,
      token,
      authCookieOptions()
    );

    res.cookie(
      "school_csrf",
      csrfToken,
      csrfCookieOptions()
    );

    res.status(200).json(
      new ApiResponse(
        200,
        { authenticated: true },
        "Admin login successful"
      )
    );
  }
);

export const logout = asyncHandler(
  async (req, res) => {
    const options = authCookieOptions();

    const csrfOptions = csrfCookieOptions();

    res.clearCookie(env.COOKIE_NAME, options);

    res.clearCookie("school_csrf", csrfOptions);

    res.status(200).json(
      new ApiResponse(
        200,
        null,
        "Logged out successfully"
      )
    );
  }
);

export const session = asyncHandler(
  async (req, res) => {
    res.status(200).json(
      new ApiResponse(
        200,
        {
          authenticated: true,
          role: "admin"
        },
        "Admin session active"
      )
    );
  }
);