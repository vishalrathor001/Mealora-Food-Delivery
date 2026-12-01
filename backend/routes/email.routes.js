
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

        if (!tokens.refresh_token) {
            return res.status(400).send(
                "Refresh token missing. Please authorize again."
            );
        }

        res.send("Gmail authorization successful. Your credentials are configured.");
    } catch (error) {
        console.error("Gmail OAuth callback error:", error);
        res.status(500).send("Gmail authorization failed.");
    }
});

export default emailRouter;
