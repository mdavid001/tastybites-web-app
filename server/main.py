from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
import models
from sqlalchemy.orm import joinedload
from database import SessionLocal, engine, get_db
from schemas import CustomerCreate, CustomerOut, CustomerUpdate, OrderCreate, OrderOut
from pydantic import BaseModel
from typing import List, Optional
import json
import os
from pathlib import Path
import datetime
from datetime import datetime, date
from models import Customer, Order
from fastapi.middleware.cors import CORSMiddleware

models.Base.metadata.create_all(bind=engine)
app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Or ["*"] for all, but less secure
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Dependency to get a database session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Create a new customer
@app.post("/api/customers")
def create_customer(customer: CustomerCreate, db: Session = Depends(get_db)):
    db_customer = models.Customer(
        first_name=customer.first_name,
        surname=customer.surname,
        middle_name=customer.middle_name,
        dob=customer.dob,
        address=customer.address,
        reg_date=date.today()
    )
    db.add(db_customer)
    db.commit()
    db.refresh(db_customer)
    print("📦 Received customer:", customer.dict())
    return {"message": "Customer created", "id": db_customer.id}

# Get all customers
@app.get("/api/customers")
def get_customers(db: Session = Depends(get_db)):
    return db.query(models.Customer).all()

@app.delete("/api/customers/{customer_id}")
def delete_customer(customer_id: int, db: Session = Depends(get_db)):
    customer = db.query(models.Customer).filter(models.Customer.id == customer_id).first()
    if not customer:
        raise HTTPException(status_code=404, detail="Customer not found")
    
    db.delete(customer)
    db.commit()
    return {"message": f"Customer with ID {customer_id} deleted"}

@app.put("/api/customers/{customer_id}")
def update_customer(customer_id: int, updated_data: CustomerUpdate, db: Session = Depends(get_db)):
    customer = db.query(models.Customer).filter(models.Customer.id == customer_id).first()
    if not customer:
        return {"error": "Customer not found"}

    for key, value in updated_data.dict(exclude_unset=True).items():
        setattr(customer, key, value)

    db.commit()
    db.refresh(customer)
    return {"message": "Customer updated", "id": customer.id}

@app.get("/api/customers/", response_model=List[CustomerOut])
def get_customers(db: Session = Depends(get_db)):
    customers = db.query(Customer).filter(
        Customer.developer_flag.in_([False, None])
    ).order_by(Customer.first_name).all()
    return customers


# POST to create a new order
@app.post("/api/orders", response_model=OrderOut)
def create_order(order: OrderCreate, db: Session = Depends(get_db)):
    customer = db.query(Customer).filter(Customer.id == order.customer_id).first()
    if not customer:
        raise HTTPException(status_code=404, detail="Customer not found")
    
    new_order = Order(**order.dict())
    db.add(new_order)
    db.commit()
    db.refresh(new_order)

    return new_order

# GET all orders
@app.get("/api/orders", response_model=List[OrderOut])
def get_orders(db: Session = Depends(get_db)):
    orders = db.query(Order).options(joinedload(Order.customer)).all()
    return orders
