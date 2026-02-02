from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime, date
from enum import Enum

from enum import Enum

class PaymentMethod(str, Enum):
    card = "card"
    cash = "cash"
    mobile_payment = "mobile_payment"

class CustomerCreate(BaseModel):
    first_name: str
    surname: str
    middle_name: Optional[str] = None
    dob: Optional[str] = None
    address: Optional[str] = None
    developer_flag: bool
    date_of_registration: str


class CustomerOut(BaseModel):
    id: int
    first_name: str
    surname: str
    middle_name: Optional[str] = None
    dob: Optional[str] = None
    address: Optional[str] = None
    developer_flag: Optional[bool]
    reg_date: date = Field(default_factory=date.today)
    model_config = {
        "from_attributes": True
    }

class CustomerUpdate(BaseModel):
    first_name: Optional[str] = None
    surname: Optional[str] = None
    middle_name: Optional[str] = None
    dob: Optional[str] = None
    address: Optional[str] = None
    developer_flag: Optional[bool] = None

    model_config = {
        "from_attributes": True
    }


class OrderCreate(BaseModel):
    product_name: str
    quantity: int
    total_price: float
    customer_id: int
    special_instructions: Optional[str] = None
    payment_method: PaymentMethod = PaymentMethod.card
    next_reservation_date: Optional[datetime] = None

class OrderOut(BaseModel):
    id: int
    product_name: str
    quantity: int
    total_price: float
    customer: CustomerOut
    special_instructions: Optional[str] = None
    payment_method: PaymentMethod = PaymentMethod.card
    next_reservation_date: Optional[datetime] = None

    class Config:
        from_attributes = True