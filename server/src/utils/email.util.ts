import nodemailer from 'nodemailer';

export const sendOtpEmail = async (
  to: string,
  otp: string,
  purpose: 'verify' | 'reset' = 'verify'
): Promise<void> => {
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;

  if (!user || !pass) {
    throw new Error('EMAIL_USER or EMAIL_PASS is missing in environment variables');
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user, pass },
  });

  const isReset = purpose === 'reset';
  const subject = isReset
    ? 'HomePlate - Password Reset OTP'
    : 'HomePlate - Verify Your Email';

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 12px;">
      <h2 style="color: #111827; margin-top: 0;">${
        isReset ? 'Reset Your Password' : 'Verify Your Email'
      }</h2>
      <p style="color: #4b5563; font-size: 14px;">
        Use the OTP below to ${
          isReset ? 'reset your HomePlate password' : 'complete your HomePlate registration'
        }. It will expire in <strong>5 minutes</strong>.
      </p>
      <div style="font-size: 28px; font-weight: bold; letter-spacing: 6px; text-align: center; padding: 14px; background: #f3f4f6; border-radius: 8px; margin: 20px 0; color: #111827;">
        ${otp}
      </div>
      <p style="color: #6b7280; font-size: 12px; margin-bottom: 0;">
        If you didn't request this, you can safely ignore this email.
      </p>
    </div>
  `;

  const info = await transporter.sendMail({
    from: `"HomePlate" <${user}>`,
    to,
    subject,
    html,
  });

  console.log('OTP email sent:', info.messageId);
};