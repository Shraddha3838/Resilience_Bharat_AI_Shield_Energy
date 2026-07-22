"""Supply chain risk and traceability models."""
from datetime import datetime
from typing import Optional, List, Dict
from pydantic import BaseModel, Field


class Material(BaseModel):
    """Raw material for battery production."""
    material_id: str
    name: str
    type: str
    source_country: str
    supplier_id: str
    purity: float
    quantity_available: float
    price_per_unit: float
    carbon_footprint: float
    ethical_score: float
    geopolitical_risk: float


class Supplier(BaseModel):
    """Battery supplier model."""
    supplier_id: str
    name: str
    type: str
    country: str
    region: str
    materials: List[str]
    certifications: List[str]
    risk_score: float
    financial_health: float
    delivery_reliability: float
    quality_score: float
    lead_time_days: int
    alternative_count: int
    last_audit_date: Optional[datetime]
    compliance_status: str


class SupplyChainRisk(BaseModel):
    """Supply chain risk assessment."""
    risk_id: str
    supplier_id: str
    material_id: str
    risk_type: str
    risk_score: float = Field(..., ge=0, le=100)
    probability: float
    impact: float
    timeframe: str
    description: str
    mitigation_strategy: str
    alternative_suppliers: List[Dict]
    cost_impact: float
    timeline_impact: int
    confidence: float


class TraceabilityRecord(BaseModel):
    """Material traceability record."""
    trace_id: str
    material_id: str
    batch_number: str
    origin: str
    processing_steps: List[Dict]
    certifications: List[str]
    carbon_footprint_total: float
    supply_chain_steps: List[Dict]
    quality_events: List[Dict]
    compliance_status: str
    traceability_score: float


class GeopoliticalExposure(BaseModel):
    """Geopolitical risk exposure."""
    country: str
    region: str
    stability_index: float
    trade_restrictions: List[str]
    tariff_rates: Dict[str, float]
    regulatory_risk: float
    supply_disruption_probability: float
    alternative_regions: List[str]
    impact_assessment: str


class SupplyChainGraph(BaseModel):
    """Supply chain knowledge graph model."""
    nodes: List[Dict]
    edges: List[Dict]
    central_suppliers: List[str]
    bottleneck_materials: List[str]
    risk_hotspots: List[Dict]
    dependency_score: float
    resilience_score: float
    alternative_paths: List[List[str]]