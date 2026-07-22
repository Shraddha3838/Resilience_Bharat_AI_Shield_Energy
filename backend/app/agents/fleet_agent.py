"""Fleet Agent - Module 2: Fleet Electrification Readiness & Procurement Intelligence."""
import numpy as np
from datetime import datetime
from typing import Dict, Any
from .base_agent import BaseAgent
from ..models.agent import AgentState


class FleetAgent(BaseAgent):
    """Agent for fleet electrification analysis and procurement recommendations."""
    
    def __init__(self, config: Dict = None):
        super().__init__("fleet_agent", config)
    
    async def _analyze(self, state: AgentState) -> Dict:
        fleet_data = state.context.get("fleet_data", {})
        ice_vehicles = fleet_data.get("ice_vehicles", 50)
        avg_daily_distance = fleet_data.get("avg_daily_distance", 100)
        payload_kg = fleet_data.get("payload_kg", 5000)
        charging_available = fleet_data.get("charging_stations", 5)
        power_available = fleet_data.get("power_kw", 500)
        
        readiness_score = min(100, (
            (charging_available / max(1, ice_vehicles * 0.3)) * 30 +
            (power_available / max(1, ice_vehicles * 10)) * 20 +
            (1 - avg_daily_distance / 400) * 25 +
            (payload_kg < 8000) * 25
        ))
        
        analysis = {
            "fleet_size": ice_vehicles,
            "avg_daily_distance": avg_daily_distance,
            "payload_capacity": payload_kg,
            "charging_availability": charging_available,
            "power_availability": power_available,
            "readiness_score": round(readiness_score, 2),
            "electrification_eligible": int(ice_vehicles * readiness_score / 100),
            "roi_estimate": round(readiness_score * 1.5, 2)
        }
        state.context["analysis"] = analysis
        return {"analysis_complete": True, "analysis": analysis}
    
    async def _reason(self, state: AgentState) -> Dict:
        analysis = state.context.get("analysis", {})
        score = analysis.get("readiness_score", 0)
        
        reasoning = {
            "fleet_electrification_score": score,
            "charging_infrastructure_score": min(100, score * 1.1),
            "power_availability_score": min(100, score * 0.9),
            "payback_period_months": int(max(12, 60 - score * 0.4)),
            "carbon_reduction_potential": round(score * 2.5, 1),
            "vehicle_replacement_roadmap": self._generate_roadmap(score),
            "confidence": round(0.5 + score / 200, 2)
        }
        state.context["reasoning"] = reasoning
        state.confidence = reasoning["confidence"]
        return {"reasoning_complete": True, "reasoning": reasoning}
    
    async def _execute(self, state: AgentState) -> Dict:
        analysis = state.context.get("analysis", {})
        reasoning = state.context.get("reasoning", {})
        score = analysis.get("readiness_score", 0)
        
        output = {
            "readiness_assessment": {
                "readiness_score": score,
                "total_vehicles": analysis.get("fleet_size", 0),
                "electrification_eligible": analysis.get("electrification_eligible", 0),
                "charging_infrastructure_score": reasoning.get("charging_infrastructure_score", 0),
                "power_availability_score": reasoning.get("power_availability_score", 0),
                "roi_estimate": analysis.get("roi_estimate", 0),
                "payback_period_months": reasoning.get("payback_period_months", 0),
                "carbon_reduction_potential": reasoning.get("carbon_reduction_potential", 0)
            },
            "oem_recommendation": {
                "recommended_oem": "Tata Motors EV",
                "vehicle_model": "Tata Ace EV",
                "suitability_score": round(score * 0.95, 2),
                "range_km": 250,
                "payload_kg": 3000,
                "battery_capacity_kwh": 75,
                "estimated_cost": 1200000,
                "warranty_years": 5
            },
            "battery_recommendation": {
                "chemistry": "LFP",
                "capacity_kwh": 75,
                "cycle_life": 3000,
                "cost_per_kwh": 120,
                "sustainability_score": round(score * 0.01, 2)
            },
            "replacement_roadmap": reasoning.get("vehicle_replacement_roadmap", []),
            "procurement_recommendation": {
                "quantity": analysis.get("electrification_eligible", 0),
                "total_cost": analysis.get("electrification_eligible", 0) * 1200000,
                "volume_discount": 0.15,
                "delivery_timeline": 180,
                "score": score,
                "confidence": state.confidence,
                "reasoning": "Recommendation based on fleet duty cycle, payload requirements, and charging infrastructure readiness"
            }
        }
        
        state.output = output
        return {"execution_complete": True, "output": output}
    
    def _generate_roadmap(self, score: float) -> list:
        phases = []
        if score > 30:
            phases.append({"phase": 1, "vehicles": 10, "timeline": "0-6 months", "investment": 12000000, "priority": "critical"})
        if score > 50:
            phases.append({"phase": 2, "vehicles": 25, "timeline": "6-18 months", "investment": 30000000, "priority": "high"})
        phases.append({"phase": 3, "vehicles": 50, "timeline": "18-36 months", "investment": 60000000, "priority": "medium"})
        return phases
    
    def _generate_explanation(self, result: Any) -> str:
        output = result.get("output", {}) if isinstance(result, dict) else {}
        readiness = output.get("readiness_assessment", {})
        score = readiness.get("readiness_score", 0)
        return f"Fleet electrification readiness score: {score}/100. Eligible vehicles: {readiness.get('electrification_eligible', 0)}/{readiness.get('total_vehicles', 0)}. Estimated ROI: {readiness.get('roi_estimate', 0)}%."
    
    def _generate_reasoning(self, result: Any) -> str:
        return "Analyzed ICE fleet composition, duty cycles, payload requirements, charging infrastructure, and power availability to generate electrification readiness score and procurement roadmap."


class MaintenanceAgent(BaseAgent):
    """Agent for Maintenance Operations Optimizer - Module 6."""
    
    def __init__(self, config: Dict = None):
        super().__init__("maintenance_agent", config)
    
    async def _analyze(self, state: AgentState) -> Dict:
        data = state.context.get("maintenance_data", {})
        analysis = {
            "fleet_size": data.get("fleet_size", 100),
            "current_backlog": data.get("backlog", 15),
            "avg_downtime": data.get("avg_downtime_hours", 4.5),
            "battery_replacements_pending": data.get("battery_replacements", 5),
            "workshops_available": data.get("workshops", 3),
            "technicians_available": data.get("technicians", 20)
        }
        state.context["analysis"] = analysis
        return {"analysis_complete": True, "analysis": analysis}
    
    async def _reason(self, state: AgentState) -> Dict:
        analysis = state.context.get("analysis", {})
        backlog = analysis.get("current_backlog", 15)
        technicians = analysis.get("technicians_available", 20)
        downtime = analysis.get("avg_downtime", 4.5)
        
        schedule_efficiency = max(0, min(100, 100 - (backlog / max(1, technicians)) * 10))
        availability = max(0, min(100, 100 - (backlog * downtime / 100)))
        
        reasoning = {
            "schedule_efficiency": round(schedule_efficiency, 1),
            "fleet_availability": round(availability, 1),
            "optimal_workshops": max(1, int(backlog / 5)),
            "optimal_technicians": max(technicians, int(backlog * 1.5)),
            "maintenance_lead_time_days": int(backlog / max(1, technicians) * 2),
            "downtime_prediction": round(downtime * (1 + backlog / 100), 1)
        }
        state.context["reasoning"] = reasoning
        state.confidence = 0.85
        return {"reasoning_complete": True, "reasoning": reasoning}
    
    async def _execute(self, state: AgentState) -> Dict:
        analysis = state.context.get("analysis", {})
        reasoning = state.context.get("reasoning", {})
        
        output = {
            "schedule": {
                "total_scheduled": int(reasoning.get("optimal_technicians", 20) * 2),
                "urgent_maintenance": analysis.get("battery_replacements_pending", 5),
                "routine_maintenance": int(reasoning.get("optimal_technicians", 20) * 1.5)
            },
            "workshop_allocation": {
                "workshops_needed": reasoning.get("optimal_workshops", 3),
                "utilization_rate": reasoning.get("schedule_efficiency", 80),
                "efficiency_score": round(reasoning.get("fleet_availability", 85), 1)
            },
            "technician_allocation": {
                "technicians_available": analysis.get("technicians_available", 20),
                "technicians_needed": reasoning.get("optimal_technicians", 20),
                "workload_balance": round(85 - reasoning.get("schedule_efficiency", 80) * 0.3, 1)
            },
            "fleet_availability": {
                "availability_percentage": reasoning.get("fleet_availability", 85),
                "downtime_prediction_hours": reasoning.get("downtime_prediction", 5),
                "recommendations": [
                    "Increase workshop capacity by 20%",
                    "Cross-train technicians for battery replacements",
                    "Implement predictive maintenance scheduling"
                ]
            },
            "battery_replacement_schedule": [
                {"battery_id": f"BAT-{i:03d}", "priority": "high" if i < 3 else "medium", "scheduled_date": datetime.now().isoformat()}
                for i in range(1, analysis.get("battery_replacements_pending", 5) + 1)
            ]
        }
        state.output = output
        return {"execution_complete": True, "output": output}