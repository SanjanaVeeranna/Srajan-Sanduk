import re
from datetime import date
from typing import Literal

from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator, model_validator
from pydantic.alias_generators import to_camel

PHONE_RE = re.compile(r"^[0-9+\-\s]{7,20}$")
SLUG_RE = re.compile(r"^[a-z0-9][a-z0-9-]{0,78}$")


def _clean(v: str) -> str:
    """Drop control characters (keep newline/tab) and trim."""
    return "".join(ch for ch in v if ch in "\n\t" or ord(ch) >= 32).strip()


class CamelModel(BaseModel):
    model_config = ConfigDict(alias_generator=to_camel, populate_by_name=True, from_attributes=True)


class ProductOut(CamelModel):
    id: str
    name: str
    category: str
    price: int
    occasion: str
    tag: str
    image: str
    alt: str
    materials: str
    size: str
    making_time: str
    care: str
    description: str
    active: bool


class ProductIn(CamelModel):
    model_config = ConfigDict(alias_generator=to_camel, populate_by_name=True, extra="forbid")
    id: str
    name: str = Field(min_length=1, max_length=160)
    category: str = Field(min_length=1, max_length=40)
    price: int = Field(ge=0, le=10_000_000)
    occasion: str = Field(default="", max_length=80)
    tag: str = Field(default="", max_length=40)
    image: str = Field(default="", max_length=300)
    alt: str = Field(default="", max_length=300)
    materials: str = Field(default="", max_length=300)
    size: str = Field(default="", max_length=200)
    making_time: str = Field(default="", max_length=80)
    care: str = Field(default="", max_length=300)
    description: str = Field(default="", max_length=4000)
    active: bool = True

    @field_validator("id")
    @classmethod
    def _slug(cls, v):
        if not SLUG_RE.match(v):
            raise ValueError("id must be a lowercase slug (a-z, 0-9, -)")
        return v


class ProductUpdate(CamelModel):
    model_config = ConfigDict(alias_generator=to_camel, populate_by_name=True, extra="forbid")
    name: str | None = Field(default=None, min_length=1, max_length=160)
    category: str | None = Field(default=None, min_length=1, max_length=40)
    price: int | None = Field(default=None, ge=0, le=10_000_000)
    occasion: str | None = Field(default=None, max_length=80)
    tag: str | None = Field(default=None, max_length=40)
    image: str | None = Field(default=None, max_length=300)
    alt: str | None = Field(default=None, max_length=300)
    materials: str | None = Field(default=None, max_length=300)
    size: str | None = Field(default=None, max_length=200)
    making_time: str | None = Field(default=None, max_length=80)
    care: str | None = Field(default=None, max_length=300)
    description: str | None = Field(default=None, max_length=4000)
    active: bool | None = None


class EnquiryIn(CamelModel):
    name: str = Field(min_length=1, max_length=80)
    phone: str
    email: EmailStr | None = None
    message: str = Field(min_length=1, max_length=2000)
    kind: Literal["enquiry", "custom", "bulk"] = "enquiry"
    product_id: str | None = Field(default=None, max_length=80)
    occasion: str | None = Field(default=None, max_length=80)
    quantity: int | None = Field(default=None, ge=1, le=10000)
    needed_by: date | None = None
    website: str | None = None  # honeypot: real users leave it empty

    @field_validator("name", "message", "occasion", "product_id", mode="before")
    @classmethod
    def _strip(cls, v):
        return _clean(v) if isinstance(v, str) else v

    @field_validator("phone", mode="before")
    @classmethod
    def _phone(cls, v):
        v = _clean(v) if isinstance(v, str) else v
        if not isinstance(v, str) or not PHONE_RE.match(v):
            raise ValueError("invalid phone number")
        return v

    @model_validator(mode="after")
    def _non_empty(self):
        if not self.name or not self.message:
            raise ValueError("name and message are required")
        return self


class EnquiryCreated(BaseModel):
    id: int
    status: str


class EnquiryOut(CamelModel):
    id: int
    name: str
    phone: str
    email: str | None
    message: str
    kind: str
    product_id: str | None
    occasion: str | None
    quantity: int | None
    needed_by: str | None
    status: str
    created_at: str


class EnquiryStatusIn(BaseModel):
    model_config = ConfigDict(extra="forbid")
    status: Literal["new", "contacted", "done"]
