"""Data models for EVIntel AI platform."""
from .battery import BatteryHealth, BatteryDegradation, ChargingRecommendation
from .fleet import FleetAsset, FleetElectrification, VehicleReplacement
from .supply_chain import Supplier, Material, SupplyChainRisk, Traceability
from .manufacturing import QualityInspection, DefectRecord, ManufacturingKPI
from .carbon import CarbonEmission, NetZeroProgress, EmissionReduction
from .maintenance import MaintenanceSchedule, WorkshopAllocation, DowntimePrediction
from .digital_twin import DigitalTwinState, SimulationScenario, WhatIfResult
from .agent import AgentState, AgentAction, AgentResponse, OrchestrationPlan