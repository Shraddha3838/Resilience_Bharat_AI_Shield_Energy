"""Carbon intelligence and net zero tracking models."""
from datetime import datetime
from typing import Optional, List, Dict
from pydantic import BaseModel, Field


class CarbonEmission(BaseModel):
    """Carbon emission tracking model."""
    emission_id: str
    asset_id: str
    scope: str = Field(..., pattern="^(scope1|scope2|scope3)$")
    co2_equivalent: float
    source_type: str
    timestamp: datetime
    energy_consumed: float
    energy_unit: str
    calculation_method: str
    verified: bool
    reduction_eligible: bool


class FleetEmission(BaseModel):
    """Fleet-level emission aggregation."""
    fleet_id: str
    total_co2: float
    scope1_total: float
    scope2_total: float
    scope3_total: float
    emissions_per_km: float
    emissions_per_vehicle: float
    baseline_emissions: float
    reduction_target: float
    current_reduction: float
    tracking_period_start: datetime
    tracking_period_end: datetime


class EnergyConsumption(BaseModel):
    """Energy consumption tracking."""
    consumption_id: str
    asset_id: str
    energy_kwh: float
    charging_efficiency: float
    grid_carbon_intensity: float
    renewable_percentage: float
    cost_per_kwh: float
    total_cost: float
    timestamp: datetime
    charging_station_id: Optional[str]


class NetZeroProgress(BaseModel):
    """Net Zero readiness and progress."""
    organization_id: str
    net_zero_target_year: int
    current_progress_percentage: float
    carbon_reduced_annual: float
    offset_purchased: float
    renewable_energy_percentage: float
    ev_fleet_percentage: float
    green_procurement_score: float
    net_zero_readiness_score: float
    milestones_achieved: List[str]
    next_milestones: List[Dict]
    on_track: bool
    confidence: float


class EmissionReductionStrategy(BaseModel):
    """Emission reduction strategy recommendation."""
    strategy_id: str
    strategy_type: str
    description: str
    estimated_reduction: float
    implementation_cost: float
    roi_period_months: int
    priority: int
    impact_score: float
    feasibility_score: float
    dependencies: List[str]
    timeline_months: int
    reasoning: str
    confidence: float


class GreenProcurementScore(BaseModel):
    """Green procurement score for suppliers."""
    supplier_id: str
    environmental_score: float
    carbon_footprint: float
    sustainable_practices_score: float
    certifications: List[str]
    renewable_energy_usage: float
    waste_reduction_rate: float
    water_usage_efficiency: float
    overall_score: float
    recommendation: str


class CarbonDashboard(BaseModel):
    """Carbon intelligence dashboard data."""
    total_emissions: float
    emissions_by_scope: Dict[str, float]
    emissions_by_asset: Dict[str, float]
    reduction_progress: float
    offset_status: str
    renewable_mix: float
    top_emitters: List[Dict]
    trend_data: List[Dict]
    kpi_summary: Dict[str, float]