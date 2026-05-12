import { transporter }
from "./mailTransporter";

export const sendResetPasswordEmail =
  async (
    email: string,
    resetLink: string
  ) => {

    try {

      await transporter.sendMail({

        from:
          `"Auth System" <${process.env.EMAIL_USER}>`,

        to: email,

        subject: "Reset Your Password",

        html: `
          <div style="font-family: Arial;">

            <h2>Password Reset</h2>

            <p>
              Click below button to reset your password.
            </p>

            <a
              href="${resetLink}"
              style="
                background: blue;
                color: white;
                padding: 10px 20px;
                text-decoration: none;
                border-radius: 5px;
              "
            >
              Reset Password
            </a>

            <p>
              This link expires in 15 minutes.
            </p>

          </div>
        `,
      });

      return true;

    } catch (error) {

      console.error(
        "Reset email error:",
        error
      );

      throw new Error(
        "Failed to send reset password email"
      );
    }
};