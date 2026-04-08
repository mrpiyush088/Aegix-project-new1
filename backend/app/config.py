import os
from pydantic_settings import BaseSettings, SettingsConfigDict
from dotenv import load_dotenv

load_dotenv()

class Settings(BaseSettings):
    app_name: str = "AegisX-Core"
    database_url: str = os.getenv("DATABASE_URL", "postgresql://user:password@localhost:5432/aegisx")
    debug: bool = True
    
    # JWT Configuration
    secret_key: str = os.getenv("SECRET_KEY", "your-secret-key")
    algorithm: str = os.getenv("ALGORITHM", "HS256")
    access_token_expire_minutes: int = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "30"))

    # SMTP Configuration
    smtp_email: str = os.getenv("SMTP_EMAIL", "techorigin12@gmail.com")
    smtp_password: str = os.getenv("SMTP_PASSWORD", "")
    smtp_server: str = os.getenv("SMTP_SERVER", "smtp.gmail.com")
    smtp_port: int = int(os.getenv("SMTP_PORT", "587"))

    model_config = SettingsConfigDict(env_file=".env")

settings = Settings()
