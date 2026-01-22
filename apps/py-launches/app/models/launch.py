from sqlalchemy import Column, Integer, String, DateTime, Boolean, ForeignKey, Date
from sqlalchemy.orm import relationship
from sqlalchemy.ext.declarative import declarative_base
from datetime import date
from pydantic import BaseModel

Base = declarative_base()

class Rocket(Base):
    __tablename__ = "rocket"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)

class Launch(Base):
    __tablename__ = "launches"

    id = Column(Integer, primary_key=True, index=True)
    rocketId = Column(Integer, ForeignKey("rocket.id"))
    date = Column(Date)
    success = Column(Boolean)
    launchCode = Column(String, index=True)

    rocket = relationship("Rocket")

# Pydantic models
class RocketBase(BaseModel):
    name: str

class RocketCreate(RocketBase):
    pass

class RocketModel(RocketBase):
    id: int

    class Config:
        orm_mode = True

class LaunchBase(BaseModel):
    rocketId: int
    date: date
    success: bool
    launchCode: str

class LaunchCreate(LaunchBase):
    pass

class LaunchModel(LaunchBase):
    id: int
    rocket: RocketModel

    class Config:
        orm_mode = True