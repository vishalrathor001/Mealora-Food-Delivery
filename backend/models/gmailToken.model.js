
import mongoose from "mongoose";

const gmailTokenSchema = new mongoose.Schema(
    {
        provider: {
            type: String,
            required: true,
            unique: true,
            default: "gmail"
        },
        encryptedRefreshToken: {
            type: String,
            required: true
        },
        iv: {
            type: String,
            required: true
        },
        authTag: {
            type: String,
            required: true
        }
    },
    { timestamps: true }
);

const GmailToken = mongoose.model("GmailToken", gmailTokenSchema);

export default GmailToken;
