
import { google } from "googleapis";
import crypto from "crypto";
import GmailToken from "../models/gmailToken.model.js";

let oauth2Client;

const getEncryptionKey = () => {
    const secret = process.env.GMAIL_TOKEN_ENCRYPTION_KEY;

    if (!secret) {
        throw new Error("GMAIL_TOKEN_ENCRYPTION_KEY is missing");
    }

    return crypto.createHash("sha256").update(secret).digest();
};

const getOAuth2Client = () => {
    if (!oauth2Client) {
        oauth2Client = new google.auth.OAuth2(
            process.env.GMAIL_CLIENT_ID,
            process.env.GMAIL_CLIENT_SECRET,
            process.env.GMAIL_REDIRECT_URI
        );
    }

    return oauth2Client;
};

const encryptToken = (token) => {
    const iv = crypto.randomBytes(12);

    const cipher = crypto.createCipheriv(
        "aes-256-gcm",
        getEncryptionKey(),
        iv
    );

    const encrypted = Buffer.concat([
        cipher.update(token, "utf8"),
        cipher.final()
    ]);

    return {
        encryptedRefreshToken: encrypted.toString("base64"),
        iv: iv.toString("base64"),
        authTag: cipher.getAuthTag().toString("base64")
    };
};

const decryptToken = ({ encryptedRefreshToken, iv, authTag }) => {
    const decipher = crypto.createDecipheriv(
        "aes-256-gcm",
        getEncryptionKey(),
        Buffer.from(iv, "base64")
    );

    decipher.setAuthTag(Buffer.from(authTag, "base64"));

    const decrypted = Buffer.concat([
        decipher.update(Buffer.from(encryptedRefreshToken, "base64")),
        decipher.final()
    ]);

    return decrypted.toString("utf8");
};

export const saveGmailRefreshToken = async (refreshToken) => {
    if (!refreshToken) {
        throw new Error("Refresh token is required");
    }

    const encryptedData = encryptToken(refreshToken);

    await GmailToken.findOneAndUpdate(
        { provider: "gmail" },
        {
            $set: {
                ...encryptedData,
                provider: "gmail"
            }
        },
        {
            upsert: true,
            new: true,
            runValidators: true,
            setDefaultsOnInsert: true
        }
    );

    getOAuth2Client().setCredentials({
        refresh_token: refreshToken
    });

    console.log("Gmail refresh token saved securely in MongoDB");
};

export const initializeGmailAuth = async () => {
    const client = getOAuth2Client();

    const savedToken = await GmailToken.findOne({
        provider: "gmail"
    });

    if (savedToken) {
        const refreshToken = decryptToken(savedToken);

        client.setCredentials({
            refresh_token: refreshToken
        });

        console.log("Gmail credentials loaded from MongoDB");
        return;
    }

    const environmentToken = process.env.GMAIL_REFRESH_TOKEN;

    if (!environmentToken) {
        throw new Error(
            "No Gmail refresh token found in MongoDB or environment variables"
        );
    }

    await saveGmailRefreshToken(environmentToken);

    console.log("Initial Gmail refresh token migrated to MongoDB");
};

export const getGmailClient = () => {
    return google.gmail({
        version: "v1",
        auth: getOAuth2Client()
    });
};

export const getGmailAuthUrl = (state) => {
    return getOAuth2Client().generateAuthUrl({
        access_type: "offline",
        prompt: "consent",
        scope: ["https://www.googleapis.com/auth/gmail.send"],
        state
    });
};

export const exchangeCodeForTokens = async (code) => {
    const client = getOAuth2Client();

    const { tokens } = await client.getToken(code);

    if (!tokens.refresh_token) {
        tokens.refresh_token = client.credentials.refresh_token;
    }

    client.setCredentials(tokens);

    return tokens;
};
