export const USER_MESSAGES = {
  // Error Messages
  EMAIL_ALREADY_EXISTS: "This email is already registered",
  USER_NOT_FOUND: "User not found",
  USER_ALREADY_VERIFIED: "User is already verified",
  INVALID_CREDENTIALS: "Invalid email or password",
  ACCOUNT_NOT_VERIFIED: "Account is not verified, please verify the OTP first",
  NO_OTP_FOUND: "No OTP found, please request a new OTP",
  INVALID_OTP: "Invalid OTP code",
  OTP_EXPIRED: "OTP has expired, please request a new one",
  FAILED_VERIFICATION: "Failed to update user verification status",
  EMAIL_NOT_EXIST: "User with this email does not exist",

  // Success Messages 
  REGISTER_SUCCESS: "User registered successfully. Please verify OTP sent to your email",
  OTP_VERIFIED_SUCCESS: "OTP verified successfully",
  OTP_RESENT_SUCCESS: "A new OTP has been sent to your email",
  LOGIN_SUCCESS: "Login successful",
  RESET_OTP_SENT: "Password reset OTP sent to your email",
  PASSWORD_RESET_SUCCESS: "Password has been reset successfully",
} as const;