from fastapi import APIRouter
from app.database import collection
from app.schemas import FilterRequest

router = APIRouter()


@router.get("/api/data")
async def get_data():

    data = []

    async for document in collection.find():

        document["_id"] = str(document["_id"])

        data.append(document)

    return data

@router.get("/api/filters")
async def get_filters():

    countries = await collection.distinct("country")
    topics = await collection.distinct("topic")
    sectors = await collection.distinct("sector")
    regions = await collection.distinct("region")
    pestles = await collection.distinct("pestle")
    sources = await collection.distinct("source")
    cities = await collection.distinct("city")

    return {
        "countries": sorted([c for c in countries if c]),
        "topics": sorted([t for t in topics if t]),
        "sectors": sorted([s for s in sectors if s]),
        "regions": sorted([r for r in regions if r]),
        "pestles": sorted([p for p in pestles if p]),
        "sources": sorted([s for s in sources if s]),
        "cities": sorted([c for c in cities if c])
    }


@router.post("/api/filter")
async def filter_data(filters: FilterRequest):

    query = {}

    if filters.country:
        query["country"] = filters.country

    if filters.topic:
        query["topic"] = filters.topic

    if filters.region:
        query["region"] = filters.region

    if filters.sector:
        query["sector"] = filters.sector

    if filters.pestle:
        query["pestle"] = filters.pestle

    if filters.source:
        query["source"] = filters.source

    if filters.city:
        query["city"] = filters.city

    
    
    print("MongoDB Query:", query)
    data = []

    async for document in collection.find(query):
        document["_id"] = str(document["_id"])
        data.append(document)

    return data



@router.get("/api/dashboard")
async def dashboard_summary():
    total_records = await collection.count_documents({})
    countries = await collection.distinct("country")
    topics = await collection.distinct("topic")
    regions = await collection.distinct("region")
    sources = await collection.distinct("source")
    cities = await collection.distinct("city")
    end_years = await collection.distinct("end_year")
    return {
        "total_records": total_records,
        "total_countries": len([c for c in countries if c]),
        "total_topics": len([t for t in topics if t]),
        "total_regions": len([r for r in regions if r]),
        "total_sources": len([s for s in sources if s]),
        "total_cities": len([c for c in cities if c])
    }


@router.get("/api/country-chart")
async def country_chart():

    pipeline = [
    {
        "$group": {
            "_id": "$country",
            "count": {
                "$sum": 1
            }
        }
    },
    {
        "$project": {
            "_id": 0,
            "country": "$_id",
            "count": 1
        }
    },
    {
        "$sort": {
            "count": -1
        }
    }
    ]

    result = []

    async for document in collection.aggregate(pipeline):
        result.append(document)
    return result


def build_pipeline(field_name):
    pipeline = [
        {
            "$group": {
                "_id": f"${field_name}",
                "count": {
                    "$sum": 1
                }
            }
        },
        {
            "$sort": {
                "count": -1
            }
        },
        {
            "$project": {
            "_id": 0,
            field_name: "$_id",
            "count": 1
        }
        }
    ]

    return pipeline

async def get_chart_data(field_name):
    pipeline = build_pipeline(field_name)
    result = []
    async for document in collection.aggregate(pipeline):
        result.append(document)

    return result



@router.get("/api/analytics")
async def analytics():

    return {
        "countryChart": await get_chart_data("country"),
        "topicChart": await get_chart_data("topic"),
        "regionChart": await get_chart_data("region"),
        "sectorChart": await get_chart_data("sector"),
        "sourceChart": await get_chart_data("source"),
        "cityChart": await get_chart_data("city"),
        "intensityChart": await get_average_chart_data(
            "country",
            "intensity"
        ),

        "likelihoodChart": await get_average_chart_data(
            "country",
            "likelihood"
        ),

        "relevanceChart": await get_average_chart_data(
            "country",
            "relevance"
        )

    }
def build_average_pipeline(group_field, value_field):

    pipeline = [

        {
            "$match": {
                value_field: {
                    "$ne": None
                }
            }
        },

        {
            "$group": {
                "_id": f"${group_field}",
                "average": {
                    "$avg": f"${value_field}"
                }
            }
        },
        {
            "$sort": {
                "average": -1

            }
        },

        {
            "$project": {
                "_id": 0,
                group_field: "$_id",
                "average": 1
            }

        }

    ]

    return pipeline
async def get_average_chart_data(group_field, value_field):
    pipeline = build_average_pipeline(group_field, value_field)
    result = []
    async for document in collection.aggregate(pipeline):
        result.append(document)

    return result

