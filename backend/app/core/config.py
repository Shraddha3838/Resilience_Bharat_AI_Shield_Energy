"""Application configuration with enterprise settings."""
from pydantic_settings import BaseSettings
from typing import Optional, List
import os


class Settings(BaseSettings):
    """Enterprise application settings."""
    
    # Application
    APP_NAME: str = "EVIntel AI"
    APP_VERSION: str = "2.0.0"
    APP_DESCRIPTION: str = "AI for Industrial EV Supply Chain & Asset Intelligence"
    DEBUG: bool = False
    ENVIRONMENT: str = "production"
    
    # API
    API_V1_PREFIX: str = "/api/v1"
    API_HOST: str = "0.0.0.0"
    API_PORT: int = 8000
    CORS_ORIGINS: List[str] = ["http://localhost:3000", "http://localhost:3001"]
    
    # Database
    DATABASE_URL: str = "postgresql+asyncpg://evintel:evintel123@localhost:5432/evintel"
    REDIS_URL: str = "redis://localhost:6379/0"
    
    # Neo4j
    NEO4J_URI: str = "bolt://localhost:7687"
    NEO4J_USER: str = "neo4j"
    NEO4J_PASSWORD: str = "evintel123"
    
    # Security
    SECRET_KEY: str = "evintel-ai-secret-key-2024-enterprise"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60
    
    # AI Models
    OPENAI_API_KEY: Optional[str] = os.getenv("OPENAI_API_KEY")
    ANTHROPIC_API_KEY: Optional[str] = os.getenv("ANTHROPIC_API_KEY")
    MODEL_TEMPERATURE: float = 0.1
    MODEL_MAX_TOKENS: int = 4096
    
    # Agent Configuration
    AGENT_TIMEOUT: int = 30
    MAX_AGENT_ITERATIONS: int = 10
    ENABLE_AGENT_ORCHESTRATION: bool = True
    
    # Digital Twin
    TWIN_UPDATE_INTERVAL: int = 5
    SIMULATION_STEPS: int = 100
    ENABLE_DIGITAL_TWIN: bool = True
    
    # Monitoring
    ENABLE_METRICS: bool = True
    ENABLE_TRACING: bool = True
    LOG_LEVEL: str = "INFO"
    
    # Cache
    CACHE_TTL: int = 300
    ENABLE_CACHE: bool = True
    
    class Config:
        env_file = ".env"
        case_sensitive = True


settings = Settings()