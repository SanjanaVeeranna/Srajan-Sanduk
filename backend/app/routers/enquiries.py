from fastapi import APIRouter, Depends, Request, status
from sqlalchemy.orm import Session

from ..deps import get_db
from ..limiter import limiter
from ..models import Enquiry
from ..schemas import EnquiryCreated, EnquiryIn

router = APIRouter(prefix="/api/enquiries", tags=["enquiries"])


@router.post("", response_model=EnquiryCreated, status_code=status.HTTP_201_CREATED)
@limiter.limit("5/minute")
def create_enquiry(request: Request, body: EnquiryIn, db: Session = Depends(get_db)):
    if body.website:  # honeypot filled: pretend success, store nothing
        return EnquiryCreated(id=0, status="new")
    e = Enquiry(
        name=body.name, phone=body.phone, email=str(body.email) if body.email else None,
        message=body.message, kind=body.kind, product_id=body.product_id, occasion=body.occasion,
        quantity=body.quantity, needed_by=body.needed_by.isoformat() if body.needed_by else None,
    )
    db.add(e)
    db.commit()
    return EnquiryCreated(id=e.id, status=e.status)
