from datetime import datetime

from sqlalchemy import Column, Date, DateTime, Float, ForeignKey, Integer, String
from sqlalchemy.orm import relationship

from app.db.database import Base


class FarmerCrop(Base):
    __tablename__ = "farmer_crops"

    id = Column(Integer, primary_key=True, index=True)
    farmer_id = Column(Integer, ForeignKey("users.id"), index=True, nullable=False)
    farm_id = Column(Integer, ForeignKey("farms.id"), nullable=True)
    crop_name = Column(String, nullable=False)
    sowing_date = Column(Date, nullable=True)
    stage_offset_days = Column(Integer, default=0, nullable=False)
    land_area = Column(Float, default=1.0, nullable=False)
    land_unit = Column(String, default="Acres", nullable=True)
    soil_type = Column(String, nullable=True)
    irrigation_source = Column(String, nullable=True)
    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    farmer = relationship("User", back_populates="crops")
