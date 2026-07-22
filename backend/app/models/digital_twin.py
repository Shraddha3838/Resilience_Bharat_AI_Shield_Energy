"""Digital twin and simulation models."""
from datetime import datetime
from typing import Optional, List, Dict, Any
from pydantic import BaseModel, Field


class DigitalTwinState(BaseModel):
    """Digital twin state representation."""
    twin_id: str
    fleet_state: Dict[str, Any]
    battery_state: Dict[str, Any]
    charging_state: Dict[str, Any]
    manufacturing_state: Dict[str, Any]
    supply_chain_state: Dict[str, Any]
    maintenance_state: Dict[str, Any]
    carbon_state: Dict[str, Any]
    last_updated: datetime
    sync_status: str
    version: int


class SimulationScenario(BaseModel):
    """What-if simulation scenario."""
    scenario_id: str
    name: str
    description: str
    type: str = Field(..., pattern="^(supplier_failure|battery_recall|charging_outage|demand_spike|material_shortage|fleet_expansion|custom)$")
    parameters: Dict[str, Any]
    duration_days: int
    created_at: datetime
    status: str


class WhatIfResult(BaseModel):
    """What-if simulation result."""
    scenario_id: str
    impact_analysis: Dict[str, Any]
    fleet_impact: Dict[str, float]
    battery_impact: Dict[str, float]
    supply_chain_impact: Dict[str, float]
    carbon_impact: Dict[str, float]
    financial_impact: Dict[str, float]
    risk_score: float
    recommended_actions: List[str]
    confidence: float
    simulation_time: datetime


class TwinVisualization(BaseModel):
    """Digital twin visualization data."""
    nodes: List[Dict]
    edges: List[Dict]
    fleet_health: float
    battery_health: float
    supply_chain_health: float
    manufacturing_health: float
    carbon_status: str
    active_alerts: List[Dict]
    real_time_metrics: Dict[str, float]