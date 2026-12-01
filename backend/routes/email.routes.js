
import express from "express";
import crypto from "crypto";

import {
    getGmailAuthUrl,
    exchangeCodeForTokens,
    saveGmailRefreshToken
} from "../utils/gmail.js";

const emailRouter = express.Router();

const requireGmailAdmin = (req, res, next) => {
    const adminUsername = process.env.GMAIL_OAUTH_ADMIN_USERNAME;
    const adminPassword = process.env.GMAIL_OAUTH_ADMIN_PASSWORD;

    // Fail closed if credentials are not configured
    if (!adminUsername || !adminPassword) {
        return res.status(503).send("Gmail authorization is unavailable.");
    }

    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith("Basic ")) {
        res.set("WWW-Authenticate", 'Basic realm="Mealora Gmail Admin"');
        return res.status(401).send("Authentication required.");
    }

    try {
        const encodedCredentials = authorization.slice(6);
        const decodedCredentials = Buffer
            .from(encodedCredentials, "base64")
            .toString("utf8");

        const separatorIndex = decodedCredentials.indexOf(":");

        if (separatorIndex === -1) {
            return res.status(401).send("Invalid credentials.");
        }

        const username = decodedCredentials.slice(0, separatorIndex);
        const password = decodedCredentials.slice(separatorIndex + 1);

        const safeCompare = (a, b) => {
            const first = Buffer.from(a);
            const second = Buffer.from(b);

            return first.length === second.length &&
                crypto.timingSafeEqual(first, second);
        };

        const validUsername = safeCompare(username, adminUsername);
        const validPassword = safeCompare(password, adminPassword);

        if (!validUsername || !validPassword) {
            res.set("WWW-Authenticate", 'Basic realm="Mealora Gmail Admin"');
            return res.status(401).send("Invalid credentials.");
        }

        next();
    } catch (error) {
        return res.status(401).send("Invalid authentication.");
    }
};


const STATE_COOKIE = "gmail_oauth_state";

const cookieOptions = {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    maxAge: 10 * 60 * 1000,
    path: "/api/email"
};

// Start Gmail OAuth authorization
emailRouter.get("/oauth", requireGmailAdmin, (req, res) => {
    try {
        const state = crypto.randomBytes(32).toString("hex");

        res.cookie(STATE_COOKIE, state, cookieOptions);

        const authUrl = getGmailAuthUrl(state);

        res.redirect(authUrl);
    } catch (error) {
        console.error("Gmail OAuth initiation error:", error.message);
        res.status(500).send("Unable to start Gmail authorization.");
    }
});

// Google OAuth callback
emailRouter.get("/oauth2callback", async (req, res) => {
    try {
        const { code, state, error } = req.query;
        const savedState = req.cookies[STATE_COOKIE];

        res.clearCookie(STATE_COOKIE, {
            httpOnly: true,
            secure: true,
            sameSite: "lax",
            path: "/api/email"
        });

        if (error) {
            return res.status(400).send("Gmail authorization was denied.");
        }

        if (
            !state ||
            !savedState ||
            typeof state !== "string" ||
            typeof savedState !== "string" ||
            state !== savedState
        ) {
            return res.status(403).send("Invalid OAuth state. Please try again.");
        }

        if (!code || typeof code !== "string") {
            return res.status(400).send("Authorization code is missing.");
        }

        const tokens = await exchangeCodeForTokens(code);

        if (!tokens.refresh_token) {
            return res.status(400).send(
                "Refresh token was not returned. Please authorize again."
            );
        }

        await saveGmailRefreshToken(tokens.refresh_token);

        res.send(`
            <h2>Gmail authorization successful!</h2>
            <p>Your Gmail refresh token has been encrypted and saved in MongoDB.</p>
            <p>You can close this page now.</p>
        `);

    } catch (error) {
        console.error("Gmail OAuth callback error:", error.message);
        res.status(500).send("Gmail authorization failed.");
    }
});

export default emailRouter;
