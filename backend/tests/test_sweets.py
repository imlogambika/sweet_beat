import pytest
from fastapi import status

@pytest.fixture
def admin_token(client):
    """Create admin user and return token"""
    from app.models.user import User, UserRole
    from app.core.security import get_password_hash, create_access_token
    from tests.conftest import TestingSessionLocal
    
    db = TestingSessionLocal()
    admin = User(email="admin@example.com", hashed_password=get_password_hash("admin123"), role=UserRole.ADMIN)
    db.add(admin)
    db.commit()
    db.refresh(admin)
    token = create_access_token({"sub": admin.email, "role": admin.role.value})
    db.close()
    return token

@pytest.fixture
def user_token(client):
    """Create regular user and return token"""
    response = client.post("/api/auth/register", json={
        "email": "user@example.com",
        "password": "user123"
    })
    login_response = client.post("/api/auth/login", json={
        "email": "user@example.com",
        "password": "user123"
    })
    return login_response.json()["access_token"]

def test_create_sweet_admin_only(client, admin_token):
    """Test only admin can create sweets"""
    response = client.post("/api/sweets", 
        headers={"Authorization": f"Bearer {admin_token}"},
        json={
            "name": "Chocolate Bar",
            "category": "Chocolate",
            "price": 2.50,
            "quantity": 100
        })
    assert response.status_code == status.HTTP_201_CREATED
    data = response.json()
    assert data["name"] == "Chocolate Bar"
    assert data["quantity"] == 100

def test_create_sweet_user_forbidden(client, user_token):
    """Test regular user cannot create sweets"""
    response = client.post("/api/sweets",
        headers={"Authorization": f"Bearer {user_token}"},
        json={
            "name": "Chocolate Bar",
            "category": "Chocolate",
            "price": 2.50,
            "quantity": 100
        })
    assert response.status_code == status.HTTP_403_FORBIDDEN

def test_get_all_sweets(client, admin_token):
    """Test retrieving all sweets"""
    client.post("/api/sweets",
        headers={"Authorization": f"Bearer {admin_token}"},
        json={"name": "Sweet 1", "category": "Candy", "price": 1.00, "quantity": 50})
    client.post("/api/sweets",
        headers={"Authorization": f"Bearer {admin_token}"},
        json={"name": "Sweet 2", "category": "Chocolate", "price": 2.00, "quantity": 30})
    
    response = client.get("/api/sweets")
    assert response.status_code == status.HTTP_200_OK
    data = response.json()
    assert len(data) == 2

def test_search_sweets_by_name(client, admin_token):
    """Test searching sweets by name"""
    client.post("/api/sweets",
        headers={"Authorization": f"Bearer {admin_token}"},
        json={"name": "Dark Chocolate", "category": "Chocolate", "price": 3.00, "quantity": 20})
    
    response = client.get("/api/sweets/search?name=Dark")
    assert response.status_code == status.HTTP_200_OK
    data = response.json()
    assert len(data) == 1
    assert "Dark" in data[0]["name"]

def test_search_sweets_by_category(client, admin_token):
    """Test searching sweets by category"""
    client.post("/api/sweets",
        headers={"Authorization": f"Bearer {admin_token}"},
        json={"name": "Gummy Bears", "category": "Gummy", "price": 1.50, "quantity": 100})
    
    response = client.get("/api/sweets/search?category=Gummy")
    assert response.status_code == status.HTTP_200_OK
    data = response.json()
    assert len(data) == 1
    assert data[0]["category"] == "Gummy"

def test_purchase_sweet_success(client, admin_token, user_token):
    """Test successful purchase reduces quantity"""
    create_response = client.post("/api/sweets",
        headers={"Authorization": f"Bearer {admin_token}"},
        json={"name": "Lollipop", "category": "Candy", "price": 0.50, "quantity": 10})
    sweet_id = create_response.json()["id"]
    
    response = client.post(f"/api/sweets/{sweet_id}/purchase",
        headers={"Authorization": f"Bearer {user_token}"},
        json={"quantity": 3})
    assert response.status_code == status.HTTP_200_OK
    
    get_response = client.get(f"/api/sweets")
    sweet = next(s for s in get_response.json() if s["id"] == sweet_id)
    assert sweet["quantity"] == 7

def test_purchase_insufficient_stock(client, admin_token, user_token):
    """Test purchase fails when insufficient stock"""
    create_response = client.post("/api/sweets",
        headers={"Authorization": f"Bearer {admin_token}"},
        json={"name": "Rare Candy", "category": "Candy", "price": 5.00, "quantity": 2})
    sweet_id = create_response.json()["id"]
    
    response = client.post(f"/api/sweets/{sweet_id}/purchase",
        headers={"Authorization": f"Bearer {user_token}"},
        json={"quantity": 5})
    assert response.status_code == status.HTTP_400_BAD_REQUEST

def test_restock_sweet_admin_only(client, admin_token):
    """Test only admin can restock sweets"""
    create_response = client.post("/api/sweets",
        headers={"Authorization": f"Bearer {admin_token}"},
        json={"name": "Mint", "category": "Candy", "price": 1.00, "quantity": 5})
    sweet_id = create_response.json()["id"]
    
    response = client.post(f"/api/sweets/{sweet_id}/restock",
        headers={"Authorization": f"Bearer {admin_token}"},
        json={"quantity": 20})
    assert response.status_code == status.HTTP_200_OK
    
    get_response = client.get("/api/sweets")
    sweet = next(s for s in get_response.json() if s["id"] == sweet_id)
    assert sweet["quantity"] == 25

def test_update_sweet_admin_only(client, admin_token):
    """Test only admin can update sweets"""
    create_response = client.post("/api/sweets",
        headers={"Authorization": f"Bearer {admin_token}"},
        json={"name": "Old Name", "category": "Candy", "price": 1.00, "quantity": 10})
    sweet_id = create_response.json()["id"]
    
    response = client.put(f"/api/sweets/{sweet_id}",
        headers={"Authorization": f"Bearer {admin_token}"},
        json={"name": "New Name", "price": 1.50})
    assert response.status_code == status.HTTP_200_OK
    data = response.json()
    assert data["name"] == "New Name"
    assert float(data["price"]) == 1.50

def test_delete_sweet_admin_only(client, admin_token):
    """Test only admin can delete sweets"""
    create_response = client.post("/api/sweets",
        headers={"Authorization": f"Bearer {admin_token}"},
        json={"name": "To Delete", "category": "Candy", "price": 1.00, "quantity": 10})
    sweet_id = create_response.json()["id"]
    
    response = client.delete(f"/api/sweets/{sweet_id}",
        headers={"Authorization": f"Bearer {admin_token}"})
    assert response.status_code == status.HTTP_204_NO_CONTENT
    
    get_response = client.get("/api/sweets")
    assert not any(s["id"] == sweet_id for s in get_response.json())
