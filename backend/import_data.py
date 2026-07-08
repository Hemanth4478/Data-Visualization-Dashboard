import asyncio
import json

from app.database import collection


async def import_data():
    with open("jsondata.json", "r", encoding="utf-8") as file:
        data = json.load(file)

    result = await collection.insert_many(data)

    print(f"Inserted {len(result.inserted_ids)} documents successfully.")


if __name__ == "__main__":
    asyncio.run(import_data())