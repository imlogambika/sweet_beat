from sqlalchemy.orm import Session
from fastapi import HTTPException, status
from app.models.sweet import Sweet
from app.schemas.sweet import SweetCreate, SweetUpdate

class SweetService:
    @staticmethod
    def create_sweet(db: Session, sweet_data: SweetCreate) -> Sweet:
        sweet = Sweet(**sweet_data.model_dump())
        db.add(sweet)
        db.commit()
        db.refresh(sweet)
        return sweet
    
    @staticmethod
    def get_all_sweets(db: Session) -> list[Sweet]:
        return db.query(Sweet).all()
    
    @staticmethod
    def get_sweet_by_id(db: Session, sweet_id: int) -> Sweet:
        sweet = db.query(Sweet).filter(Sweet.id == sweet_id).first()
        if not sweet:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Sweet not found")
        return sweet
    
    @staticmethod
    def search_sweets(db: Session, name: str = None, category: str = None, 
                     min_price: float = None, max_price: float = None) -> list[Sweet]:
        query = db.query(Sweet)
        if name:
            query = query.filter(Sweet.name.ilike(f"%{name}%"))
        if category:
            query = query.filter(Sweet.category.ilike(f"%{category}%"))
        if min_price:
            query = query.filter(Sweet.price >= min_price)
        if max_price:
            query = query.filter(Sweet.price <= max_price)
        return query.all()
    
    @staticmethod
    def update_sweet(db: Session, sweet_id: int, sweet_data: SweetUpdate) -> Sweet:
        sweet = SweetService.get_sweet_by_id(db, sweet_id)
        for key, value in sweet_data.model_dump(exclude_unset=True).items():
            setattr(sweet, key, value)
        db.commit()
        db.refresh(sweet)
        return sweet
    
    @staticmethod
    def delete_sweet(db: Session, sweet_id: int):
        sweet = SweetService.get_sweet_by_id(db, sweet_id)
        db.delete(sweet)
        db.commit()
    
    @staticmethod
    def purchase_sweet(db: Session, sweet_id: int, quantity: int) -> Sweet:
        sweet = SweetService.get_sweet_by_id(db, sweet_id)
        if sweet.quantity < quantity:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, 
                              detail=f"Insufficient stock. Available: {sweet.quantity}")
        sweet.quantity -= quantity
        db.commit()
        db.refresh(sweet)
        return sweet
    
    @staticmethod
    def restock_sweet(db: Session, sweet_id: int, quantity: int) -> Sweet:
        sweet = SweetService.get_sweet_by_id(db, sweet_id)
        sweet.quantity += quantity
        db.commit()
        db.refresh(sweet)
        return sweet
