from pydantic import BaseModel, EmailStr, Field, field_validator

from app.core.security import validate_password_policy


class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"

class TokenPayload(BaseModel):
    sub: str | None = None
    exp: int | None = None

class ForgotPasswordRequest(BaseModel):
    email: EmailStr

class ResetPasswordRequest(BaseModel):
    token: str
    new_password: str = Field(min_length=8, max_length=128)

    @field_validator("new_password")
    @classmethod
    def check_new_password_policy(cls, v: str) -> str:
        return validate_password_policy(v)

class MessageResponse(BaseModel):
    message: str