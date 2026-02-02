from sqlalchemy import Column, Integer, String, Boolean, Date, ForeignKey, DateTime, Float, Text
from database import Base
import datetime
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship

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

    orders = relationship("Order", back_populates="customer" , cascade="all, delete-orphan")

class Order(Base):
    __tablename__ = "orders"
    id = Column(Integer, primary_key=True, index=True)
    customer_id = Column(Integer, ForeignKey("customers.id"), nullable=False)  # Mandatory link to customer
    product_name = Column(String(100), nullable=False)
    quantity = Column(Integer, nullable=False, default=1)
    total_price = Column(Float, nullable=False)
    order_date = Column(DateTime(timezone=True), server_default=func.now())
    special_instructions = Column(Text, nullable=True)  # Optional notes (e.g., "Gift wrapping")
    payment_method = Column(String(50), nullable=False, default="card")  # e.g., "paypal", "crypto"
    next_reservation_date = Column(DateTime(timezone=True), nullable=True)  # For recurring orders
    customer = relationship("Customer", back_populates="orders")