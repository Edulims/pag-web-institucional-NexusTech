from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
    )

    secret_key: str = "dev-secret-key-change-in-production"
    database_url: str = "sqlite+aiosqlite:///./data/app.db"
    allowed_origins: list[str] = ["http://localhost", "https://localhost", "http://localhost:3000"]
    debug: bool = False
    log_level: str = "INFO"


settings = Settings()
