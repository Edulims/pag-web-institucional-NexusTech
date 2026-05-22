from datetime import datetime

from pydantic import BaseModel, EmailStr, Field, field_validator
import re


class ContactCreate(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    phone: str | None = Field(default=None, max_length=20)
    subject: str = Field(min_length=3, max_length=200)
    message: str = Field(min_length=10, max_length=2000)

    @field_validator("name", "subject", "message", mode="before")
    @classmethod
    def strip_html(cls, v: str) -> str:
        return re.sub(r"<[^>]*>", "", str(v)).strip()

    @field_validator("phone", mode="before")
    @classmethod
    def validate_phone(cls, v: str | None) -> str | None:
        if v is None or v == "":
            return None
        cleaned = re.sub(r"[^\d+\-\s()]", "", v)
        return cleaned if cleaned else None


class ContactRead(BaseModel):
    id: int
    name: str
    email: str
    phone: str | None
    subject: str
    message: str
    created_at: datetime

    model_config = {"from_attributes": True}
