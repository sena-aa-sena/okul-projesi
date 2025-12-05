from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sqlalchemy import create_engine, Column, Integer, String
from sqlalchemy.orm import sessionmaker, declarative_base

DATABASE_URL = "sqlite:///./okul.db"
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(bind=engine)
Base = declarative_base()

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String)
    email = Column(String, unique=True, index=True)
    password = Column(String)
    role = Column(String)

Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class LoginModel(BaseModel):
    email: str
    password: str

@app.on_event("startup")
def create_test_user():
    db = SessionLocal()
    if not db.query(User).filter(User.email == "bolum@univ.edu.tr").first():
        user = User(full_name="Ahmet Hoca", email="bolum@univ.edu.tr", password="123", role="department_rep")
        db.add(user)
        dean = User(full_name="Mehmet Dekan", email="dekan@univ.edu.tr", password="123", role="dean")
        db.add(dean)
        db.commit()
    db.close()

@app.post("/api/login")
def login(data: LoginModel):
    db = SessionLocal()
    user = db.query(User).filter(User.email == data.email, User.password == data.password).first()
    db.close()
    
    if user:
        return {"durum": "basarili", "isim": user.full_name, "rol": user.role}
    else:
        raise HTTPException(status_code=400, detail="Hatalı giriş")

@app.get("/api/dashboard")
def get_stats(rol: str):
    if rol == "department_rep":
        return {
            "kutu1_baslik": "Toplam Ders", "kutu1_deger": "12",
            "kutu2_baslik": "Hoca Sayısı", "kutu2_deger": "8"
        }
    elif rol == "dean":
        return {
            "kutu1_baslik": "Bölüm Sayısı", "kutu1_deger": "9",
            "kutu2_baslik": "Amfi Doluluk", "kutu2_deger": "%78"
        }
    return {}

@app.get("/api/courses")
def get_courses():
    return [
        {"ad": "Matematik 101", "kod": "MAT101"},
        {"ad": "Fizik 101", "kod": "FIZ101"},
        {"ad": "Algoritma", "kod": "CENG101"}
    ]

@app.post("/api/create-schedule")
def create_schedule():
    return [
        {"gun": "Pazartesi", "saat": "09:00 - 09:50", "ders": "Matematik 101", "yer": "D-101", "hoca": "Prof. Dr. A. Yılmaz"},
        {"gun": "Pazartesi", "saat": "10:00 - 10:50", "ders": "Fizik 101", "yer": "Amfi-1", "hoca": "Dr. B. Kaya"},
        {"gun": "Pazartesi", "saat": "11:00 - 11:50", "ders": "Algoritma", "yer": "Lab-2", "hoca": "Öğr. Gör. C. Demir"},
        {"gun": "Pazartesi", "saat": "13:00 - 13:50", "ders": "Matematik 101 (Uygulama)", "yer": "D-101", "hoca": "Prof. Dr. A. Yılmaz"},
    ]
