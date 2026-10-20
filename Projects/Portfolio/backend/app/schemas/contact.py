from pydantic import BaseModel, ConfigDict, EmailStr, Field


class ContactCreate(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True, extra="forbid")

    name: str = Field(min_length=2, max_length=100)
    email: EmailStr = Field(max_length=254)
    subject: str = Field(min_length=3, max_length=150)
    message: str = Field(min_length=20, max_length=5000)
    website: str = Field(default="", max_length=200)


class ContactResult(BaseModel):
    message: str
