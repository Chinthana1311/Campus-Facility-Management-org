from fastapi.testclient import TestClient
from backend.main import app

client = TestClient(app)

def test_read_main():
    response = client.get("/complaints")
    assert response.status_code == 200
    assert isinstance(response.json(), list)

def test_login():
    response = client.post("/token", json={"username": "Admin321", "password": "adminuser"})
    assert response.status_code == 200
    assert response.json()["role"] == "admin"

def test_infrastructure():
    response = client.get("/infrastructure")
    assert response.status_code == 200
    assert isinstance(response.json(), list)

if __name__ == "__main__":
    try:
        test_read_main()
        test_login()
        test_infrastructure()
        print("All tests passed!")
    except AssertionError as e:
        print(f"Test failed: {e}")
    except Exception as e:
        print(f"An error occurred: {e}")
