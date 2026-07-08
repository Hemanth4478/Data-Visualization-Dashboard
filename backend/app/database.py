from motor.motor_asyncio import AsyncIOMotorClient

from app.config import (
    MONGO_URL,
    DATABASE_NAME,
    COLLECTION_NAME
)


client = AsyncIOMotorClient(MONGO_URL)

database = client[DATABASE_NAME]

collection = database[COLLECTION_NAME]