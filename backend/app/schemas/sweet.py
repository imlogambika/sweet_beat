from pydantic import BaseModel, Field
from datetime import datetime
from decimal import Decimal

class SweetCreate(BaseModel):
    name: str = Field(..., min_length=1)
    category: str = Field(..., min_length=1)
    price: Decimal = Field(..., gt=0)
    quantity: int = Field(..., ge=0)

class SweetUpdate(BaseModel):
    name: str | None = None
    category: str | None = None
    price: Decimal | None = Field(None, gt=0)
    quantity: int | None = Field(None, ge=0)

class SweetResponse(BaseModel):
    id: int
    name: str
    category: str
    price: Decimal
    quantity: int
    created_at: datetime
    updated_at: datetime | None
    
    class Config:
        from_attributes = True

class PurchaseRequest(BaseModel):
    quantity: int = Field(..., gt=0)

class RestockRequest(BaseModel):
    quantity: int = Field(..., gt=0)
