
import { getGmailClient } from "./gmail.js";

const SENDER_EMAIL = "mealora22@gmail.com";
const SENDER_NAME = "Mealora";

const sendEmail = async (to, subject, html) => {
    try {
        if (!to) {
            throw new Error("Recipient email address is required");
        }

        const gmail = getGmailClient();

        const encodedHtml = Buffer.from(html, "utf-8").toString("base64");

        const message = [
            `From: ${SENDER_NAME} <${SENDER_EMAIL}>`,
            `To: ${to}`,
            `Subject: ${subject}`,
            "MIME-Version: 1.0",
            "Content-Type: text/html; charset=UTF-8",
            "Content-Transfer-Encoding: base64",
            "",
            encodedHtml,
        ].join("\r\n");

        const raw = Buffer.from(message).toString("base64url");

        const response = await gmail.users.messages.send({
            userId: "me",
            requestBody: { raw },
        });

        console.log("Email sent successfully:", response.data.id);

        return response.data;

    } catch (error) {
        console.error("Gmail API email error:", error.message);
        throw error;
    }
};

export const sendOtpMail = async (to, otp) => {
    return sendEmail(
        to,
        "Reset Your Password - Mealora",
        `
            <h2>Password Reset</h2>
            <p>Your OTP for password reset is <b>${otp}</b>.</p>
            <p>It expires in 5 minutes.</p>
        `
    );
};

export const sendDeliveryOtpMail = async (user, otp) => {
    if (!user?.email) {
        throw new Error("Customer email address not found");
    }

    return sendEmail(
        user.email,
        "Mealora Delivery Verification OTP",
        `
            <h2>Mealora Delivery Verification</h2>
            <p>Your delivery verification OTP is <b>${otp}</b>.</p>
            <p>This OTP expires in 5 minutes.</p>
            <p>Please share this OTP with the delivery partner only after receiving your order.</p>
        `
    );
};
