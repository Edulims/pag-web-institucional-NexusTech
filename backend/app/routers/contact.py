from fastapi import APIRouter, Depends, Request
from slowapi import Limiter
from slowapi.util import get_remote_address
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_async_session
from app.schemas.contact import ContactCreate, ContactRead
from app.services import contact_service

limiter = Limiter(key_func=get_remote_address)
router = APIRouter(prefix="/api", tags=["contact"])


@router.post("/contact", response_model=ContactRead, status_code=201)
@limiter.limit("5/minute")
async def submit_contact(
    request: Request,
    data: ContactCreate,
    session: AsyncSession = Depends(get_async_session),
) -> ContactRead:
    return await contact_service.create(session, data)
