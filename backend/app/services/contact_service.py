from sqlalchemy.ext.asyncio import AsyncSession

from app.models.contact import Contact
from app.schemas.contact import ContactCreate, ContactRead


async def create(session: AsyncSession, data: ContactCreate) -> ContactRead:
    contact = Contact(
        name=data.name,
        email=data.email,
        phone=data.phone,
        subject=data.subject,
        message=data.message,
    )
    session.add(contact)
    await session.commit()
    await session.refresh(contact)
    return ContactRead.model_validate(contact)
