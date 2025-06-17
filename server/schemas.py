from pydantic import BaseModel
from typing import Optional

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
    developer_flag: bool
    reg_date: Optional[str]

    class Config:
        orm_mode = True

class CustomerUpdate(BaseModel):
    first_name: Optional[str] = None
    surname: Optional[str] = None
    middle_name: Optional[str] = None
    dob: Optional[str] = None
    address: Optional[str] = None
    developer_flag: Optional[bool] = None

    class Config:
        orm_mode = True