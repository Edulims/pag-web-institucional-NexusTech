import pytest
from httpx import AsyncClient

VALID_CONTACT = {
    "name": "Maria Silva",
    "email": "maria@exemplo.com.br",
    "phone": "+55 11 99999-0000",
    "subject": "Interesse em parceria",
    "message": "Olá, gostaria de conhecer melhor os serviços disponíveis.",
}


@pytest.mark.asyncio
async def test_submit_contact_success(client: AsyncClient):
    response = await client.post("/api/contact", json=VALID_CONTACT)
    assert response.status_code == 201
    data = response.json()
    assert data["name"] == "Maria Silva"
    assert data["email"] == "maria@exemplo.com.br"
    assert "id" in data
    assert "created_at" in data


@pytest.mark.asyncio
async def test_submit_contact_without_phone(client: AsyncClient):
    payload = {**VALID_CONTACT, "phone": None}
    response = await client.post("/api/contact", json=payload)
    assert response.status_code == 201
    assert response.json()["phone"] is None


@pytest.mark.asyncio
async def test_submit_contact_invalid_email(client: AsyncClient):
    payload = {**VALID_CONTACT, "email": "nao-é-email"}
    response = await client.post("/api/contact", json=payload)
    assert response.status_code == 422


@pytest.mark.asyncio
async def test_submit_contact_name_too_short(client: AsyncClient):
    payload = {**VALID_CONTACT, "name": "A"}
    response = await client.post("/api/contact", json=payload)
    assert response.status_code == 422


@pytest.mark.asyncio
async def test_submit_contact_message_too_short(client: AsyncClient):
    payload = {**VALID_CONTACT, "message": "curto"}
    response = await client.post("/api/contact", json=payload)
    assert response.status_code == 422


@pytest.mark.asyncio
async def test_submit_contact_strips_html(client: AsyncClient):
    payload = {**VALID_CONTACT, "name": "<script>alert('xss')</script>Maria"}
    response = await client.post("/api/contact", json=payload)
    assert response.status_code == 201
    assert "<script>" not in response.json()["name"]
