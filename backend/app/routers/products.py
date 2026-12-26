from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..deps import get_db
from ..models import Product
from ..schemas import ProductOut

router = APIRouter(prefix="/api/products", tags=["products"])


@router.get("", response_model=list[ProductOut], response_model_by_alias=True)
def list_products(
    category: str | None = Query(default=None, max_length=40),
    occasion: str | None = Query(default=None, max_length=80),
    min_price: int | None = Query(default=None, ge=0),
    max_price: int | None = Query(default=None, ge=0),
    db: Session = Depends(get_db),
):
    q = select(Product).where(Product.active.is_(True))
    if category:
        q = q.where(Product.category == category)
    if occasion:
        q = q.where(Product.occasion == occasion)
    if min_price is not None:
        q = q.where(Product.price >= min_price)
    if max_price is not None:
        q = q.where(Product.price <= max_price)
    return db.scalars(q.order_by(Product.name)).all()


@router.get("/{product_id}", response_model=ProductOut, response_model_by_alias=True)
def get_product(product_id: str, db: Session = Depends(get_db)):
    p = db.get(Product, product_id)
    if not p or not p.active:
        raise HTTPException(404, "Product not found")
    return p
