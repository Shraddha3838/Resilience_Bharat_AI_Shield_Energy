"""Battery health and lifecycle models."""
from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel, Field


class BatteryHealth(BaseModel):
    """Battery State of Health prediction model."""
    battery_id: str
    asset_id: str
    timestamp: datetime
    state_of_health: float = Field(..., ge=0, le=100)
    remaining_useful_life: int = Field(..., ge=0)
    degradation_rate: float = Field(..., ge=0)
    cycle_count: int
    temperature_avg: float
    voltage_min: float
    voltage_max: float
    capacity_fade: float
    internal_resistance: float
    health_score: float = Field(..., ge=0, le=100)
    confidence_score: float = Field(..., ge=0, le=1)
    failure_probability: float = Field(..., ge=0, le=1)
    predicted_failure_date: Optional[datetime] = None
    maintenance_urgency: str = Field(..., pattern="^(low|medium|high|critical)$")


class BatteryDegradation(BaseModel):
    """Battery degradation forecast model."""
    battery_id: str
    forecast_date: datetime
    predicted_soh: float
    degradation_rate: float
    accelerated_degradation: bool
    degradation_factors: List[str]
    recommendation: str
    confidence_interval_lower: float
    confidence_interval_upper: float


class ChargingRecommendation(BaseModel):
    """Optimal charging recommendation model."""
    battery_id: str
    optimal_charge_rate: float
    optimal_charge_level: float = Field(..., ge=0, le=100)
    estimated_charging_time: int
    recommended_start_time: datetime
    energy_cost_estimate: float
    grid_carbon_intensity: float
    battery_stress_score: float
    savings_potential: float
    reasoning: str
    confidence: float


class PredictiveMaintenanceTrigger(BaseModel):
    """Predictive maintenance trigger model."""
    battery_id: str
    trigger_type: str
    severity: str
    description: str
    recommended_action: str
    estimated_downtime: int
    cost_estimate: float
    priority: int
    window_start: datetime
    window_end: datetime


class FleetHealthScore(BaseModel):
    """Fleet-level battery health score."""
    fleet_id: str
    overall_health_score: float
    battery_count: int
    critical_batteries: int
    warning_batteries: int
    healthy_batteries: int
    avg_degradation_rate: float
    maintenance_backlog: int
    replacement_urgency: str