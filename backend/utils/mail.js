
import { Resend } from "resend";
import dotenv from "dotenv";

dotenv.config();

const resend = new Resend(process.env.RESEND_API_KEY);

const FROM_EMAIL = "Mealora <onboarding@resend.dev>";

export const sendOtpMail = async (to, otp) => {
    try {
        const { data, error } = await resend.emails.send({
            from: FROM_EMAIL,
            to: [to],
            subject: "Reset Your Password",
            html: `
                <p>Your OTP for password reset is
                <b>${otp}</b>.</p>
                <p>It expires in 5 minutes.</p>
            `
        });

        if (error) {
            throw new Error(error.message);
        }

        console.log("Password reset email sent:", data?.id);
        return data;

    } catch (error) {
        console.error("Password OTP email error:", error);
        throw error;
    }
};

export const sendDeliveryOtpMail = async (user, otp) => {
    try {
        if (!user?.email) {
            throw new Error("Customer email address not found");
        }

        const { data, error } = await resend.emails.send({
            from: FROM_EMAIL,
            to: [user.email],
            subject: "Mealora Delivery Verification OTP",
            html: `
                <h2>Mealora Delivery Verification</h2>
                <p>Your delivery verification OTP is
                <b>${otp}</b>.</p>
                <p>This OTP expires in 5 minutes.</p>
                <p>Please share this OTP with the delivery partner
                only after receiving your order.</p>
            `
        });

        if (error) {
            throw new Error(error.message);
        }

        console.log("Delivery OTP email sent:", data?.id);
        return data;

    } catch (error) {
        console.error("Delivery OTP email error:", error);
        throw error;
    }
};
