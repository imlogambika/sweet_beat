import pytest
from fastapi import status

def test_register_user(client):
    """Test user registration creates new user"""
    response = client.post("/api/auth/register", json={
        "email": "test@example.com",
        "password": "password123"
    })
    assert response.status_code == status.HTTP_201_CREATED
    data = response.json()
    assert data["email"] == "test@example.com"
    assert data["role"] == "USER"
    assert "id" in data

def test_register_duplicate_email(client):
    """Test registration fails with duplicate email"""
    client.post("/api/auth/register", json={
        "email": "test@example.com",
        "password": "password123"
    })
    response = client.post("/api/auth/register", json={
        "email": "test@example.com",
        "password": "password456"
    })
    assert response.status_code == status.HTTP_400_BAD_REQUEST

def test_login_success(client):
    """Test successful login returns JWT token"""
    client.post("/api/auth/register", json={
        "email": "test@example.com",
        "password": "password123"
    })
    response = client.post("/api/auth/login", json={
        "email": "test@example.com",
        "password": "password123"
    })
    assert response.status_code == status.HTTP_200_OK
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"

def test_login_invalid_credentials(client):
    """Test login fails with wrong password"""
    client.post("/api/auth/register", json={
        "email": "test@example.com",
        "password": "password123"
    })
    response = client.post("/api/auth/login", json={
        "email": "test@example.com",
        "password": "wrongpassword"
    })
    assert response.status_code == status.HTTP_401_UNAUTHORIZED
