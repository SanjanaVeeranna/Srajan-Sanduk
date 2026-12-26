from fastapi import APIRouter, Depends, HTTPException, Query, Response, status
from sqlalchemy import delete, select
from sqlalchemy.orm import Session

from ..deps import get_db, require_admin
from ..models import Enquiry, Product
from ..schemas import EnquiryOut, EnquiryStatusIn, ProductIn, ProductOut, ProductUpdate

router = APIRouter(prefix="/api/admin", tags=["admin"], dependencies=[Depends(require_admin)])


@router.get("/products", response_model=list[ProductOut], response_model_by_alias=True)
def admin_list_products(db: Session = Depends(get_db)):
    return db.scalars(select(Product).order_by(Product.name)).all()


@router.post("/products", response_model=ProductOut, response_model_by_alias=True,
             status_code=status.HTTP_201_CREATED)
def admin_create_product(body: ProductIn, db: Session = Depends(get_db)):
    if db.get(Product, body.id):
        raise HTTPException(409, "Product id already exists")
    p = Product(**body.model_dump())
    db.add(p)
    db.commit()
    return p


@router.put("/products/{product_id}", response_model=ProductOut, response_model_by_alias=True)
def admin_update_product(product_id: str, body: ProductUpdate, db: Session = Depends(get_db)):
    p = db.get(Product, product_id)
    if not p:
        raise HTTPException(404, "Product not found")
    for k, v in body.model_dump(exclude_unset=True).items():
        if v is not None:
            setattr(p, k, v)
    db.commit()
    return p


@router.delete("/products/{product_id}", status_code=status.HTTP_204_NO_CONTENT)
def admin_delete_product(product_id: str, db: Session = Depends(get_db)):
    p = db.get(Product, product_id)
    if not p:
        raise HTTPException(404, "Product not found")
    db.delete(p)
    db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)


def _enquiry_out(e: Enquiry) -> EnquiryOut:
    return EnquiryOut(id=e.id, name=e.name, phone=e.phone, email=e.email, message=e.message, kind=e.kind,
                      product_id=e.product_id, occasion=e.occasion, quantity=e.quantity, needed_by=e.needed_by,
                      status=e.status, created_at=e.created_at.isoformat())


@router.get("/enquiries", response_model=list[EnquiryOut], response_model_by_alias=True)
def admin_list_enquiries(status_: str | None = Query(default=None, alias="status", pattern="^(new|contacted|done)$"),
                         limit: int = Query(default=50, ge=1, le=200), offset: int = Query(default=0, ge=0),
                         db: Session = Depends(get_db)):
    q = select(Enquiry)
    if status_:
        q = q.where(Enquiry.status == status_)
    rows = db.scalars(q.order_by(Enquiry.id.desc()).limit(limit).offset(offset)).all()
    return [_enquiry_out(e) for e in rows]


@router.patch("/enquiries/{enquiry_id}", response_model=EnquiryOut, response_model_by_alias=True)
def admin_update_enquiry(enquiry_id: int, body: EnquiryStatusIn, db: Session = Depends(get_db)):
    e = db.get(Enquiry, enquiry_id)
    if not e:
        raise HTTPException(404, "Enquiry not found")
    e.status = body.status
    db.commit()
    return _enquiry_out(e)
