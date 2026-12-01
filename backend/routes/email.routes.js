
import express from "express";
import {
    getGmailAuthUrl,
    exchangeCodeForTokens,
} from "../utils/gmail.js";

const emailRouter = express.Router();

emailRouter.get("/oauth", (req, res) => {
    const authUrl = getGmailAuthUrl();
    res.redirect(authUrl);
});

emailRouter.get("/oauth2callback", async (req, res) => {
    try {
        const { code } = req.query;

        if (!code) {
            return res.status(400).send("Authorization code is missing.");
        }

        const tokens = await exchangeCodeForTokens(code);

        console.log("Gmail OAuth tokens received.");
        console.log("Refresh token available:", Boolean(tokens.refresh_token));

        res.send(
            "Gmail authorization successful. Check your backend logs for the refresh-token status."
        );
    } catch (error) {
        console.error("Gmail OAuth callback error:", error);
        res.status(500).send("Gmail authorization failed.");
    }
});

export default emailRouter;
