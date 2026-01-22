from fastapi import FastAPI
from app.controllers.launch_controller import router as launch_router

app = FastAPI()

app.include_router(launch_router, prefix="/launches", tags=["launches"])

@app.get("/")
async def root():
    return {"message": "Welcome to the Launch API"}

