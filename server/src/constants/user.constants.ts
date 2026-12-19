export const USER_MESSAGES = {
  // Error Messages
  EMAIL_ALREADY_EXISTS: "This email is already registered",
  PHONE_ALREADY_EXISTS: "An account with this phone number already exists",
  USER_NOT_FOUND: "User not found",
  USER_ALREADY_VERIFIED: "User is already verified",
  INVALID_CREDENTIALS: "Invalid email or password",
  ACCOUNT_NOT_VERIFIED: "Account is not verified, please verify the OTP first",
  NO_OTP_FOUND: "No OTP found, please request a new OTP",
  INVALID_OTP: "Invalid OTP code",
  OTP_EXPIRED: "OTP has expired, please request a new one",
  FAILED_VERIFICATION: "Failed to update user verification status",
  EMAIL_NOT_EXIST: "User with this email does not exist",
  SERVER_ERROR: "Something went wrong on our end. Please try again later",
  INVALID_INPUT: "Invalid data provided. Please check the fields",

  // Auth & Token Messages
  NO_TOKEN_PROVIDED: "Access denied. No token provided",
  INVALID_TOKEN: "Invalid or expired token",
  FORBIDDEN_RESOURCE: "Access denied. You do not have permission to access this resource",

  // Admin Specific Messages
  ADMIN_LOGIN_SUCCESS: "Admin login successful",
  ADMIN_FORBIDDEN: "Access forbidden. Only admins can access this route",
  USERS_FETCH_SUCCESS: "Users list fetched successfully",
  COOKS_FETCH_SUCCESS: "Home makers list fetched successfully",
  COOK_STATUS_UPDATED: "Home maker verification status updated successfully",


  // Success Messages 
  REGISTER_SUCCESS: "User registered successfully. Please verify OTP sent to your email",
  OTP_VERIFIED_SUCCESS: "OTP verified successfully",
  OTP_RESENT_SUCCESS: "A new OTP has been sent to your email",
  LOGIN_SUCCESS: "Login successful",
  RESET_OTP_SENT: "Password reset OTP sent to your email",
  PASSWORD_RESET_SUCCESS: "Password has been reset successfully",

  INVALID_BLOCK_STATUS: "isBlocked must be a boolean value",
  USER_BLOCKED_SUCCESS: "User blocked successfully",
  USER_UNBLOCKED_SUCCESS: "User unblocked successfully",
  USER_BLOCKED: "Your account has been blocked by the admin. Please contact support.",

} as const;


