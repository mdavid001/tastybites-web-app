from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
import models
from database import SessionLocal, engine
from schemas import CustomerCreate, CustomerOut, CustomerUpdate
from pydantic import BaseModel
from typing import List
import json
import os
from pathlib import Path
import datetime

models.Base.metadata.create_all(bind=engine)
app = FastAPI()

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
        reg_date=datetime.date.today()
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