from fastapi import APIRouter, Depends, status, Query
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.dependencies import get_current_user, require_admin
from app.schemas.sweet import SweetCreate, SweetUpdate, SweetResponse, PurchaseRequest, RestockRequest
from app.services.sweet_service import SweetService
from app.models.user import User

router = APIRouter(prefix="/api/sweets", tags=["sweets"])

@router.post("", response_model=SweetResponse, status_code=status.HTTP_201_CREATED)
def create_sweet(sweet_data: SweetCreate, db: Session = Depends(get_db), 
                admin: User = Depends(require_admin)):
    return SweetService.create_sweet(db, sweet_data)

@router.get("", response_model=list[SweetResponse])
def get_sweets(db: Session = Depends(get_db)):
    return SweetService.get_all_sweets(db)

@router.get("/search", response_model=list[SweetResponse])
def search_sweets(name: str = Query(None), category: str = Query(None),
                 min_price: float = Query(None), max_price: float = Query(None),
                 db: Session = Depends(get_db)):
    return SweetService.search_sweets(db, name, category, min_price, max_price)

@router.get("/{sweet_id}", response_model=SweetResponse)
def get_sweet(sweet_id: int, db: Session = Depends(get_db)):
    return SweetService.get_sweet_by_id(db, sweet_id)

@router.put("/{sweet_id}", response_model=SweetResponse)
def update_sweet(sweet_id: int, sweet_data: SweetUpdate, db: Session = Depends(get_db),
                admin: User = Depends(require_admin)):
    return SweetService.update_sweet(db, sweet_id, sweet_data)

@router.delete("/{sweet_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_sweet(sweet_id: int, db: Session = Depends(get_db), 
                admin: User = Depends(require_admin)):
    SweetService.delete_sweet(db, sweet_id)

@router.post("/{sweet_id}/purchase", response_model=SweetResponse)
def purchase_sweet(sweet_id: int, purchase: PurchaseRequest, db: Session = Depends(get_db),
                  user: User = Depends(get_current_user)):
    return SweetService.purchase_sweet(db, sweet_id, purchase.quantity)

@router.post("/{sweet_id}/restock", response_model=SweetResponse)
def restock_sweet(sweet_id: int, restock: RestockRequest, db: Session = Depends(get_db),
                 admin: User = Depends(require_admin)):
    return SweetService.restock_sweet(db, sweet_id, restock.quantity)
