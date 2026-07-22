"""Digital Twin Service for industrial EV ecosystem simulation."""
from datetime import datetime
from typing import Dict, Any, List
import numpy as np
from ..models.digital_twin import DigitalTwinState, SimulationScenario, WhatIfResult, TwinVisualization


class DigitalTwinService:
    """Digital Twin service for real-time EV ecosystem simulation."""
    
    def __init__(self):
        self._state = self._initialize_state()
        self._version = 0
    
    def _initialize_state(self) -> Dict[str, Any]:
        """Initialize digital twin state with default values."""
        return {
            "twin_id": "TWIN-EV-001",
            "fleet_state": {
                "total_vehicles": 100,
                "active_vehicles": 85,
                "ev_vehicles": 30,
                "ice_vehicles": 70,
                "avg_utilization": 78.5,
                "fleet_health_score": 82.3
            },
            "battery_state": {
                "total_batteries": 150,
                "avg_soh": 82.3,
                "critical_batteries": 3,
                "warning_batteries": 12,
                "healthy_batteries": 135,
                "avg_degradation_rate": 0.023,
                "replacements_pending": 5
            },
            "charging_state": {
                "total_stations": 25,
                "active_stations": 22,
                "avg_utilization": 68.5,
                "power_consumption_kw": 450,
                "renewable_percentage": 25,
                "charging_efficiency": 92.3,
                "sessions_today": 145
            },
            "manufacturing_state": {
                "plant_status": "operational",
                "yield_rate": 95.2,
                "defect_rate": 2.3,
                "throughput_daily": 500,
                "oee": 82.5,
                "quality_score": 90.8
            },
            "supply_chain_state": {
                "suppliers_active": 5,
                "materials_in_stock": ["Lithium", "Cobalt", "Nickel", "LFP", "NMC"],
                "avg_risk_score": 45.8,
                "bottleneck_materials": ["Lithium", "Cobalt"],
                "lead_time_days": 45
            },
            "maintenance_state": {
                "scheduled_maintenance": 12,
                "urgent_maintenance": 3,
                "workshops_utilized": 3,
                "technicians_active": 18,
                "fleet_availability": 85.2
            },
            "carbon_state": {
                "total_emissions_co2": 4250,
                "scope1": 2500,
                "scope2": 1750,
                "reduction_progress": 23.5,
                "net_zero_readiness": 48.3,
                "renewable_mix": 25,
                "offsets_purchased": 500
            },
            "last_updated": datetime.now().isoformat(),
            "sync_status": "synced",
            "version": self._version
        }
    
    async def get_current_state(self) -> Dict[str, Any]:
        """Get current digital twin state with live updates."""
        self._simulate_live_updates()
        return self._state
    
    async def run_simulation(self, scenario: Dict[str, Any]) -> Dict[str, Any]:
        """Run what-if simulation scenario."""
        scenario_type = scenario.get("type", "custom")
        parameters = scenario.get("parameters", {})
        duration_days = scenario.get("duration_days", 30)
        
        # Calculate impact based on scenario type
        if scenario_type == "supplier_failure":
            impact = self._simulate_supplier_failure(parameters)
        elif scenario_type == "battery_recall":
            impact = self._simulate_battery_recall(parameters)
        elif scenario_type == "charging_outage":
            impact = self._simulate_charging_outage(parameters)
        elif scenario_type == "demand_spike":
            impact = self._simulate_demand_spike(parameters)
        elif scenario_type == "material_shortage":
            impact = self._simulate_material_shortage(parameters)
        else:
            impact = self._simulate_custom_scenario(parameters)
        
        return {
            "scenario_id": f"SIM-{datetime.now().strftime('%Y%m%d%H%M%S')}",
            "scenario_type": scenario_type,
            "duration_days": duration_days,
            "impact_analysis": impact,
            "fleet_impact": {
                "availability_change": impact.get("fleet_availability", 0) - 85,
                "utilization_change": impact.get("fleet_utilization", 0) - 78
            },
            "battery_impact": {
                "avg_soh_change": -2.5 if scenario_type in ["battery_recall", "supplier_failure"] else -0.5,
                "degradation_acceleration": 15 if scenario_type == "material_shortage" else 5
            },
            "supply_chain_impact": {
                "risk_score_increase": 20 if scenario_type in ["supplier_failure", "material_shortage"] else 5,
                "lead_time_increase_days": 30 if scenario_type == "supplier_failure" else 15
            },
            "carbon_impact": {
                "emissions_increase": 10 if scenario_type == "charging_outage" else -5,
                "reduction_progress_change": -5 if scenario_type == "demand_spike" else 2
            },
            "financial_impact": {
                "cost_increase": round(np.random.uniform(1000000, 5000000), 2),
                "revenue_loss": round(np.random.uniform(2000000, 8000000), 2),
                "mitigation_cost": round(np.random.uniform(500000, 2000000), 2)
            },
            "risk_score": round(np.random.uniform(40, 85), 1),
            "recommended_actions": [
                "Activate alternative supplier agreements",
                "Deploy emergency battery inventory",
                "Optimize remaining fleet utilization",
                "Implement load shedding schedule"
            ],
            "confidence": round(np.random.uniform(0.75, 0.95), 2),
            "simulation_time": datetime.now().isoformat()
        }
    
    def _simulate_supplier_failure(self, params: Dict) -> Dict:
        """Simulate supplier failure impact."""
        return {
            "fleet_availability": 65,
            "fleet_utilization": 55,
            "production_delay_days": 45,
            "battery_shortage": 200,
            "alternative_cost_premium": 25,
            "recovery_time_days": 90
        }
    
    def _simulate_battery_recall(self, params: Dict) -> Dict:
        """Simulate battery recall impact."""
        return {
            "fleet_availability": 55,
            "fleet_utilization": 45,
            "batteries_recalled": params.get("quantity", 50),
            "replacement_time_days": 60,
            "recall_cost": 25000000,
            "downtime_per_vehicle": 72
        }
    
    def _simulate_charging_outage(self, params: Dict) -> Dict:
        """Simulate charging infrastructure outage."""
        return {
            "fleet_availability": 70,
            "fleet_utilization": 60,
            "stations_affected": params.get("stations", 5),
            "range_reduction_percentage": 35,
            "outage_duration_hours": params.get("duration", 48),
            "mobile_charging_needed": 10
        }
    
    def _simulate_demand_spike(self, params: Dict) -> Dict:
        """Simulate demand spike scenario."""
        return {
            "fleet_availability": 95,
            "fleet_utilization": 95,
            "additional_vehicles_needed": 20,
            "utilization_increase": 50,
            "revenue_potential": 10000000,
            "stress_on_maintenance": "high"
        }
    
    def _simulate_material_shortage(self, params: Dict) -> Dict:
        """Simulate material shortage impact."""
        return {
            "fleet_availability": 75,
            "fleet_utilization": 65,
            "production_reduction": 40,
            "affected_materials": params.get("materials", ["Lithium", "Cobalt"]),
            "price_increase_percentage": 30,
            "alternative_lead_time": 120
        }
    
    def _simulate_custom_scenario(self, params: Dict) -> Dict:
        """Simulate custom scenario."""
        return {
            "fleet_availability": 80,
            "fleet_utilization": 75,
            "overall_impact": "moderate",
            "key_metrics_affected": params.get("metrics", ["fleet_availability"]),
            "mitigation_complexity": "medium"
        }
    
    def _simulate_live_updates(self):
        """Simulate real-time updates to digital twin state."""
        self._state["fleet_state"]["fleet_health_score"] = round(
            82.3 + np.random.uniform(-0.5, 0.5), 1
        )
        self._state["battery_state"]["avg_soh"] = round(
            82.3 + np.random.uniform(-0.2, 0.1), 1
        )
        self._state["charging_state"]["sessions_today"] += np.random.poisson(2)
        self._state["manufacturing_state"]["yield_rate"] = round(
            95.2 + np.random.uniform(-0.3, 0.3), 1
        )
        self._state["supply_chain_state"]["avg_risk_score"] = round(
            45.8 + np.random.uniform(-1, 1), 1
        )
        self._state["maintenance_state"]["fleet_availability"] = round(
            85.2 + np.random.uniform(-0.5, 0.5), 1
        )
        self._state["carbon_state"]["reduction_progress"] = round(
            23.5 + np.random.uniform(-0.1, 0.3), 1
        )
        self._state["last_updated"] = datetime.now().isoformat()
        self._version += 1
        self._state["version"] = self._version
    
    async def get_visualization(self) -> Dict[str, Any]:
        """Get digital twin visualization data."""
        return {
            "nodes": [
                {"id": "fleet", "type": "fleet", "label": "Fleet Operations", "health": self._state["fleet_state"]["fleet_health_score"]},
                {"id": "battery", "type": "battery", "label": "Battery Systems", "health": self._state["battery_state"]["avg_soh"]},
                {"id": "charging", "type": "charging", "label": "Charging Infrastructure", "health": self._state["charging_state"]["avg_utilization"]},
                {"id": "manufacturing", "type": "manufacturing", "label": "Manufacturing Plant", "health": self._state["manufacturing_state"]["quality_score"]},
                {"id": "supply_chain", "type": "supply_chain", "label": "Supply Chain", "health": 100 - self._state["supply_chain_state"]["avg_risk_score"]},
                {"id": "maintenance", "type": "maintenance", "label": "Maintenance Center", "health": self._state["maintenance_state"]["fleet_availability"]},
                {"id": "carbon", "type": "carbon", "label": "Carbon Management", "health": self._state["carbon_state"]["net_zero_readiness"]}
            ],
            "edges": [
                {"source": "fleet", "target": "battery", "weight": 0.9, "label": "powers"},
                {"source": "fleet", "target": "charging", "weight": 0.8, "label": "uses"},
                {"source": "fleet", "target": "maintenance", "weight": 0.7, "label": "requires"},
                {"source": "battery", "target": "manufacturing", "weight": 0.6, "label": "produced_in"},
                {"source": "battery", "target": "supply_chain", "weight": 0.8, "label": "depends_on"},
                {"source": "manufacturing", "target": "supply_chain", "weight": 0.9, "label": "sourced_from"},
                {"source": "fleet", "target": "carbon", "weight": 0.7, "label": "emits"},
                {"source": "charging", "target": "carbon", "weight": 0.5, "label": "impacts"},
                {"source": "maintenance", "target": "fleet", "weight": 0.6, "label": "serves"}
            ],
            "fleet_health": self._state["fleet_state"]["fleet_health_score"],
            "battery_health": self._state["battery_state"]["avg_soh"],
            "supply_chain_health": 100 - self._state["supply_chain_state"]["avg_risk_score"],
            "manufacturing_health": self._state["manufacturing_state"]["quality_score"],
            "carbon_status": "on_track" if self._state["carbon_state"]["net_zero_readiness"] > 50 else "needs_improvement",
            "active_alerts": [
                {"node": "battery", "severity": "warning", "message": "3 batteries critical"},
                {"node": "supply_chain", "severity": "warning", "message": "Lithium supply risk high"},
                {"node": "fleet", "severity": "info", "message": "7 vehicles due for maintenance"}
            ],
            "real_time_metrics": {
                "fleet_availability": self._state["maintenance_state"]["fleet_availability"],
                "battery_health_avg": self._state["battery_state"]["avg_soh"],
                "charging_efficiency": self._state["charging_state"]["charging_efficiency"],
                "manufacturing_oee": self._state["manufacturing_state"]["oee"],
                "carbon_reduction": self._state["carbon_state"]["reduction_progress"]
            }
        }