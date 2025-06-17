from sqlalchemy import Column, Integer, String, Boolean, Date
from database import Base
import datetime

class Customer(Base):
    __tablename__ = "customers"

    id = Column(Integer, primary_key=True, index=True)
    first_name = Column(String, nullable=False)
    surname = Column(String, nullable=False)
    middle_name = Column(String, nullable=True)
    dob = Column(String, nullable=True)
    address = Column(String, nullable=True)
    reg_date = Column(Date, default=datetime.date.today)
    developer_flag = Column(Boolean, default=False)

