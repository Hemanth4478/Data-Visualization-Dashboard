from pydantic import BaseModel

from typing import Optional


class FilterRequest(BaseModel):
    end_year: Optional[int] = None
    topic: Optional[str] = None
    sector: Optional[str] = None
    region: Optional[str] = None
    pestle: Optional[str] = None
    source: Optional[str] = None
    country: Optional[str] = None
    city: Optional[str] = None