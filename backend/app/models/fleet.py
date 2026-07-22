"""Fleet electrification and procurement models."""
from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel, Field


class ICEAsset(BaseModel):
    """ICE vehicle asset for electrification analysis."""
    asset_id: str
    vehicle_type: str
    fuel_type: str
    annual_mileage: float
    payload_capacity: float
    duty_cycle: str
    daily_distance: float
    maintenance_cost: float
    fuel_cost: float
    age_years: int
    emissions_annual: float


class FleetElectrification(BaseModel):
    """Fleet electrification readiness analysis."""
    fleet_id: str
    readiness_score: float = Field(..., ge=0, le=100)
    total_vehicles: int
    electrification_eligible: int
    ice_vehicles: int
    ev_vehicles: int
    charging_infrastructure_score: float
    power_availability_score: float
    roi_estimate: float
    payback_period_months: int
    carbon_reduction_potential: float
    confidence_score: float
    reasoning: str


class OEMRecommendation(BaseModel):
    """OEM recommendation for fleet electrification."""
    oem_name: str
    vehicle_model: str
    suitability_score: float
    range_km: int
    payload_kg: float
    battery_capacity_kwh: float
    estimated_cost: float
    maintenance_cost_annual: float
    warranty_years: int
    charging_compatibility: List[str]
    recommendation_reasoning: str
    confidence: float


class BatteryRecommendation(BaseModel):
    """Battery recommendation for fleet."""
    battery_type: str
    chemistry: str
    capacity_kwh: float
    cycle_life: int
    estimated_lifespan_years: float
    cost_per_kwh: float
    weight_kg: float
    operating_temp_range: str
    charging_rate_max: float
    warranty_years: int
    sustainability_score: float
    recommendation_reasoning: str
    confidence: float


class VehicleReplacement(BaseModel):
    """Vehicle replacement roadmap."""
    asset_id: str
    current_vehicle: str
    recommended_ev: str
    replacement_priority: int
    estimated_roi: float
    payback_period: int
    annual_savings: float
    carbon_reduction: float
    recommended_date: datetime
    infrastructure_needed: List[str]
    total_investment: float
    confidence: float


class ProcurementRecommendation(BaseModel):
    """Procurement recommendation model."""
    recommendation_id: str
    vehicle_type: str
    quantity: int
    recommended_oem: str
    recommended_battery: str
    total_cost: float
    volume_discount: float
    delivery_timeline: int
    warranty_terms: str
    service_contract: str
    payment_terms: str
    risk_assessment: str
    score: float
    confidence: float
    reasoning: str