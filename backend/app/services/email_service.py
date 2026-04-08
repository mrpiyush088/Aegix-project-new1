import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from ..config import settings
import logging

logger = logging.getLogger(__name__)

def send_otp_email(email: str, otp: str):
    """
    Sends a 6-digit OTP to the specified email address using Gmail SMTP.
    """
    subject = "AegisX Verification Code"
    body = f"Your OTP is: {otp} (valid for 5 minutes)"

    message = MIMEMultipart()
    message["From"] = settings.smtp_email
    message["To"] = email
    message["Subject"] = subject
    message.attach(MIMEText(body, "plain"))

    try:
        # Connect to Gmail SMTP server
        # Explicitly using port 587 with STARTTLS as requested
        with smtplib.SMTP(settings.smtp_server, settings.smtp_port) as server:
            server.starttls()
            server.login(settings.smtp_email, settings.smtp_password)
            server.send_message(message)
        logger.info(f"OTP email sent successfully to {email}")
        return True
    except Exception as e:
        logger.error(f"Failed to send email to {email}: {str(e)}")
        # In a development/demo environment, we might want to log the OTP to the console 
        # in case email fails due to network/creds
        print(f"DEBUG: OTP for {email} is {otp}")
        return False
