
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const transporter = nodemailer.createTransport({
    service: "Gmail",
    auth: {
        user: process.env.EMAIL,
        pass: process.env.PASS,
    },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 15000,
});

export const sendOtpMail = async (to, otp) => {
    await transporter.sendMail({
        from: process.env.EMAIL,
        to,
        subject: "Reset Your Password",
        html: `<p>Your OTP for password reset is <b>${otp}</b>. It expires in 5 minutes.</p>`,
    });
};

export const sendDeliveryOtpMail = async (user, otp) => {
    console.log("STEP 5: Attempting to send delivery OTP email");

    try {
        if (!user?.email) {
            throw new Error("Customer email address not found");
        }

        const info = await transporter.sendMail({
            from: process.env.EMAIL,
            to: user.email,
            subject: "Delivery OTP",
            html: `<p>Your OTP for delivery is <b>${otp}</b>. It expires in 5 minutes.</p>`,
        });

        console.log("STEP 6: Email sending completed", info.messageId);

        return info;
    } catch (error) {
        console.error("DELIVERY EMAIL ERROR:", error);
        throw error;
    }
};
