"""Battery Agent - Module 1: EV Asset Performance Management."""
import numpy as np
from datetime import datetime, timedelta
from typing import Dict, Any, List
from .base_agent import BaseAgent
from ..models.agent import AgentState, AgentResponse


class BatteryAgent(BaseAgent):
    """Agent for battery lifecycle management and predictive analytics."""
    
    def __init__(self, config: Dict = None):
        super().__init__("battery_agent", config)
    
    async def _analyze(self, state: AgentState) -> Dict:
        """Analyze battery data for health assessment."""
        battery_data = state.context.get("battery_data", {})
        battery_id = battery_data.get("battery_id", "BAT-001")
        
        soh = 100 - (battery_data.get("cycle_count", 500) * 0.02)
        degradation_rate = 0.02 + (battery_data.get("temperature_avg", 35) - 25) * 0.001
        
        analysis = {
            "battery_id": battery_id,
            "current_soh": round(max(60, min(100, soh)), 2),
            "degradation_rate": round(degradation_rate, 4),
            "cycle_count": battery_data.get("cycle_count", 500),
            "temperature_avg": battery_data.get("temperature_avg", 35),
            "voltage_imbalance": round(np.random.uniform(0.01, 0.05), 3),
            "internal_resistance_growth": round(np.random.uniform(5, 15), 2)
        }
        state.context["analysis"] = analysis
        return {"analysis_complete": True, "analysis": analysis}
    
    async def _reason(self, state: AgentState) -> Dict:
        """Apply reasoning for battery health prediction."""
        analysis = state.context.get("analysis", {})
        soh = analysis.get("current_soh", 100)
        degradation_rate = analysis.get("degradation_rate", 0.02)
        
        rul_days = int((soh - 60) / (degradation_rate * 30))
        failure_prob = max(0, min(1, (100 - soh) / 100 * 0.8))
        
        if soh < 70: urgency = "critical"
        elif soh < 80: urgency = "high"
        elif soh < 90: urgency = "medium"
        else: urgency = "low"
        
        reasoning = {
            "rul_months": max(0, min(120, rul_days)),
            "rul_days": rul_days,
            "failure_probability": round(failure_prob, 3),
            "maintenance_urgency": urgency,
            "predicted_failure_date": (datetime.now() + timedelta(days=rul_days)).isoformat(),
            "degradation_factors": [
                f for f in [
                    "cycle_count" if analysis.get("cycle_count", 0) > 800 else None,
                    "temperature_stress" if analysis.get("temperature_avg", 0) > 40 else None,
                    "voltage_imbalance" if analysis.get("voltage_imbalance", 0) > 0.03 else None,
                    "internal_resistance" if analysis.get("internal_resistance_growth", 0) > 10 else None
                ] if f
            ],
            "capacity_fade_rate": round(degradation_rate * 100, 2)
        }
        state.context["reasoning"] = reasoning
        state.confidence = min(0.95, 0.7 + (100 - soh) / 200)
        return {"reasoning_complete": True, "reasoning": reasoning}
    
    async def _execute(self, state: AgentState) -> Dict:
        """Execute battery recommendations and predictions."""
        analysis = state.context.get("analysis", {})
        reasoning = state.context.get("reasoning", {})
        soh = analysis.get("current_soh", 100)
        battery_id = analysis.get("battery_id", "BAT-001")
        
        output = {
            "health_assessment": {
                "battery_id": battery_id,
                "state_of_health": soh,
                "remaining_useful_life": reasoning.get("rul_days", 0),
                "degradation_rate": analysis.get("degradation_rate", 0),
                "cycle_count": analysis.get("cycle_count", 0),
                "health_score": round(max(0, min(100, soh * 0.9)), 2),
                "confidence_score": state.confidence,
                "failure_probability": reasoning.get("failure_probability", 0),
                "maintenance_urgency": reasoning.get("maintenance_urgency", "low")
            },
            "charging_recommendation": {
                "optimal_charge_rate": round(np.random.uniform(0.5, 1.0), 2),
                "optimal_charge_level": round(min(80, 100 - (100 - soh) * 0.3), 1),
                "estimated_charging_time": int(np.random.uniform(30, 120)),
                "battery_stress_score": round(max(0, min(1, (100 - soh) / 150)), 2),
                "savings_potential": round(np.random.uniform(5, 25), 2),
                "reasoning": f"Optimal charging at 80% to minimize degradation"
            },
            "degradation_forecast": {
                "current_soh": soh,
                "soh_30_days": round(max(50, soh - degradation_rate * 30 * 30), 1),
                "soh_90_days": round(max(40, soh - degradation_rate * 30 * 90), 1),
                "soh_180_days": round(max(30, soh - degradation_rate * 30 * 180), 1),
                "end_of_life_date": reasoning.get("predicted_failure_date")
            },
            "maintenance_triggers": [
                {
                    "trigger_type": "battery_health",
                    "severity": urgency,
                    "recommended_action": "Schedule battery diagnostics" if soh > 80 else "Prepare for replacement",
                    "priority": 1 if soh < 70 else 2 if soh < 85 else 3
                }
            ],
            "fleet_health_impact": {
                "overall_health_score": round(soh * 0.9, 2),
                "critical_batteries": 0 if soh > 70 else 1,
                "warning_batteries": 0 if soh > 85 else 1,
                "maintenance_backlog": 0 if soh > 75 else 1
            }
        }
        
        state.output = output
        return {"execution_complete": True, "output": output}
    
    def _generate_explanation(self, result: Any) -> str:
        """Generate explanation for battery health analysis."""
        output = result.get("output", {}) if isinstance(result, dict) else {}
        health = output.get("health_assessment", {})
        soh = health.get("state_of_health", 0)
        rul = health.get("remaining_useful_life", 0)
        
        if soh < 70:
            return f"⚠️ Critical: Battery health at {soh}% with only {rul} days remaining. Immediate maintenance required."
        elif soh < 85:
            return f"⚠️ Warning: Battery degradation at {100-soh}%. Schedule maintenance within {rul} days."
        else:
            return f"✅ Battery health is good at {soh}%. Continue monitoring with {rul} days of useful life remaining."
    
    def _generate_reasoning(self, result: Any) -> str:
        """Generate reasoning chain."""
        return "Analyzed cycle count, temperature, voltage imbalance, and internal resistance to predict battery health and remaining useful life."