
import { google } from "googleapis";

const oauth2Client = new google.auth.OAuth2(
    process.env.GMAIL_CLIENT_ID,
    process.env.GMAIL_CLIENT_SECRET,
    process.env.GMAIL_REDIRECT_URI
);

oauth2Client.setCredentials({
    refresh_token: process.env.GMAIL_REFRESH_TOKEN,
});

export const getGmailClient = () => {
    return google.gmail({
        version: "v1",
        auth: oauth2Client,
    });
};

export const getGmailAuthUrl = () => {
    return oauth2Client.generateAuthUrl({
        access_type: "offline",
        prompt: "consent",
        scope: ["https://www.googleapis.com/auth/gmail.send"],
    });
};

export const setGmailCredentials = (tokens) => {
    oauth2Client.setCredentials(tokens);
    return tokens;
};


export const exchangeCodeForTokens = async (code) => {
    const { tokens } = await oauth2Client.getToken(code);
    oauth2Client.setCredentials(tokens);
    return tokens;
};
