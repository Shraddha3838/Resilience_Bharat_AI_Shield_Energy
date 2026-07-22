"""Maintenance operations optimizer models."""
from datetime import datetime
from typing import Optional, List, Dict
from pydantic import BaseModel, Field


class MaintenanceSchedule(BaseModel):
    """Maintenance scheduling optimization."""
    schedule_id: str
    asset_id: str
    maintenance_type: str
    priority: int
    scheduled_date: datetime
    estimated_duration_hours: float
    required_skills: List[str]
    assigned_technician: Optional[str]
    assigned_workshop: Optional[str]
    parts_required: List[Dict]
    cost_estimate: float
    status: str
    battery_replacement_needed: bool
    notes: Optional[str]


class WorkshopAllocation(BaseModel):
    """Workshop allocation optimization."""
    workshop_id: str
    name: str
    location: str
    capacity_total: int
    capacity_used: int
    available_slots: int
    equipment_available: List[str]
    certifications: List[str]
    utilization_rate: float
    efficiency_score: float
    current_backlog: int
    average_turnaround: float


class TechnicianAllocation(BaseModel):
    """Technician allocation model."""
    technician_id: str
    name: str
    skills: List[str]
    certifications: List[str]
    experience_years: int
    current_workload: int
    max_workload: int
    efficiency_rating: float
    availability: str
    assigned_tasks: List[Dict]
    location: str


class DowntimePrediction(BaseModel):
    """Downtime prediction model."""
    asset_id: str
    predicted_downtime_hours: float
    probability: float
    predicted_start: datetime
    predicted_end: datetime
    root_cause_probable: str
    impact_on_production: float
    cost_impact: float
    recommended_prevention: str
    confidence: float


class ServiceRecommendation(BaseModel):
    """Service recommendation model."""
    asset_id: str
    service_type: str
    urgency: str
    description: str
    estimated_cost: float
    estimated_duration: float
    recommended_date: datetime
    alternative_dates: List[datetime]
    parts_needed: List[str]
    expected_benefit: str
    priority_score: float
    confidence: float


class FleetAvailability(BaseModel):
    """Fleet availability optimization."""
    fleet_id: str
    total_vehicles: int
    available_vehicles: int
    in_maintenance: int
    scheduled_maintenance: int
    availability_percentage: float
    utilization_rate: float
    downtime_today: float
    downtime_this_week: float
    battery_replacements_pending: int
    optimization_recommendations: List[str]