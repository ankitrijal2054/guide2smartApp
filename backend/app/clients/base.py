import httpx
from contextlib import asynccontextmanager

DEFAULT_TIMEOUT = httpx.Timeout(10.0, connect=5.0)
DEFAULT_LIMITS  = httpx.Limits(max_connections=20, max_keepalive_connections=10)

class ExternalAPIError(Exception): ...
class ExternalAPITimeout(ExternalAPIError): ...
class ExternalAPIBadResponse(ExternalAPIError): ...

@asynccontextmanager
async def get_http_client():
    async with httpx.AsyncClient(timeout=DEFAULT_TIMEOUT, limits=DEFAULT_LIMITS) as client:
        yield client
