"""Carbon Agent - Module 5: Net Zero Progress & Carbon Intelligence Tracker."""
import numpy as np
from datetime import datetime, timedelta
from typing import Dict, Any
from .base_agent import BaseAgent
from ..models.agent import AgentState


class CarbonAgent(BaseAgent):
    """Agent for carbon tracking and net zero progress monitoring."""
    
    def __init__(self, config: Dict = None):
        super().__init__("carbon_agent", config)
    
    async def _analyze(self, state: AgentState) -> Dict:
        data = state.context.get("carbon_data", {})
        fleet_size = data.get("fleet_size", 100)
        ev_percentage = data.get("ev_percentage", 30)
        total_km = data.get("total_km_monthly", 100000)
        energy_consumed = data.get("energy_consumed_mwh", 500)
        renewable_pct = data.get("renewable_percentage", 25)
        
        scope1 = data.get("scope1_annual", 5000) * (1 - ev_percentage / 100)
        scope2 = energy_consumed * 0.5 * (1 - renewable_pct / 100)
        total_co2 = scope1 + scope2
        
        analysis = {
            "fleet_size": fleet_size,
            "ev_percentage": ev_percentage,
            "total_km": total_km,
            "energy_consumed_mwh": energy_consumed,
            "renewable_percentage": renewable_pct,
            "scope1_annual": round(scope1, 1),
            "scope2_annual": round(scope2, 1),
            "total_co2_annual": round(total_co2, 1),
            "co2_per_km": round(total_co2 / max(1, total_km), 4)
        }
        state.context["analysis"] = analysis
        return {"analysis_complete": True, "analysis": analysis}
    
    async def _reason(self, state: AgentState) -> Dict:
        analysis = state.context.get("analysis", {})
        ev_pct = analysis.get("ev_percentage", 30)
        renewable_pct = analysis.get("renewable_percentage", 25)
        
        net_zero_score = min(100, (ev_pct * 0.5 + renewable_pct * 0.3 + (100 - analysis.get("total_co2_annual", 5000) / 100) * 0.2))
        reduction_target = min(100, ev_pct * 1.5 + 10)
        
        reasoning = {
            "net_zero_readiness_score": round(net_zero_score, 1),
            "current_reduction": round(reduction_target, 1),
            "green_procurement_score": round(net_zero_score * 0.85, 1),
            "ev_fleet_percentage": ev_pct,
            "renewable_energy_percentage": renewable_pct,
            "on_track": net_zero_score > 50,
            "milestones": [
                {"year": datetime.now().year, "target": 20, "achieved": reduction_target > 20},
                {"year": datetime.now().year + 2, "target": 40, "achieved": False},
                {"year": datetime.now().year + 5, "target": 100, "achieved": False}
            ]
        }
        state.context["reasoning"] = reasoning
        state.confidence = round(0.75 + net_zero_score / 400, 2)
        return {"reasoning_complete": True, "reasoning": reasoning}
    
    async def _execute(self, state: AgentState) -> Dict:
        analysis = state.context.get("analysis", {})
        reasoning = state.context.get("reasoning", {})
        
        output = {
            "carbon_dashboard": {
                "total_emissions": analysis.get("total_co2_annual", 0),
                "emissions_by_scope": {
                    "scope1": analysis.get("scope1_annual", 0),
                    "scope2": analysis.get("scope2_annual", 0),
                    "scope3": round(analysis.get("total_co2_annual", 0) * 1.5, 1)
                },
                "emissions_per_km": analysis.get("co2_per_km", 0),
                "baseline_emissions": round(analysis.get("total_co2_annual", 0) * 1.3, 1),
                "current_reduction": reasoning.get("current_reduction", 0)
            },
            "net_zero_progress": {
                "net_zero_readiness_score": reasoning.get("net_zero_readiness_score", 0),
                "ev_fleet_percentage": analysis.get("ev_percentage", 0),
                "renewable_energy_percentage": analysis.get("renewable_percentage", 0),
                "green_procurement_score": reasoning.get("green_procurement_score", 0),
                "on_track": reasoning.get("on_track", False),
                "next_milestones": reasoning.get("milestones", [])
            },
            "emission_reduction_strategies": [
                {
                    "strategy": "Fleet Electrification Acceleration",
                    "estimated_reduction": 35,
                    "implementation_cost": 50000000,
                    "roi_months": 36,
                    "priority": 1
                },
                {
                    "strategy": "Solar Charging Infrastructure",
                    "estimated_reduction": 20,
                    "implementation_cost": 20000000,
                    "roi_months": 24,
                    "priority": 2
                },
                {
                    "strategy": "Route Optimization",
                    "estimated_reduction": 15,
                    "implementation_cost": 5000000,
                    "roi_months": 12,
                    "priority": 3
                }
            ],
            "energy_consumption": {
                "total_mwh_monthly": analysis.get("energy_consumed_mwh", 500),
                "charging_efficiency": 92,
                "grid_carbon_intensity": 450,
                "cost_per_kwh": 8.5,
                "renewable_mix": analysis.get("renewable_percentage", 0)
            }
        }
        state.output = output
        return {"execution_complete": True, "output": output}
    
    def _generate_explanation(self, result: Any) -> str:
        output = result.get("output", {}) if isinstance(result, dict) else {}
        progress = output.get("net_zero_progress", {})
        score = progress.get("net_zero_readiness_score", 0)
        status = "on track" if progress.get("on_track") else "needs improvement"
        return f"Net Zero readiness score: {score}/100. Fleet is {status}. Emissions reduced by {progress.get('ev_fleet_percentage', 0)}% through electrification."


class SupplierAgent(BaseAgent):
    """Agent for Supply Chain Risk & Traceability - Module 3."""
    
    def __init__(self, config: Dict = None):
        super().__init__("supplier_agent", config)
    
    async def _analyze(self, state: AgentState) -> Dict:
        data = state.context.get("supply_chain_data", {})
        suppliers = data.get("suppliers", [
            {"id": "SUP-001", "name": "LG Energy Solution", "country": "South Korea", "materials": ["NMC", "LFP"]},
            {"id": "SUP-002", "name": "CATL", "country": "China", "materials": ["LFP", "NMC"]},
            {"id": "SUP-003", "name": "Panasonic", "country": "Japan", "materials": ["NMC"]},
            {"id": "SUP-004", "name": "BYD", "country": "China", "materials": ["LFP", "Lithium"]},
            {"id": "SUP-005", "name": "SK Innovation", "country": "South Korea", "materials": ["NMC", "Cobalt"]}
        ])
        materials = data.get("materials", ["Lithium", "Cobalt", "Nickel", "LFP", "NMC"])
        
        analysis = {
            "suppliers": suppliers,
            "materials": materials,
            "total_suppliers": len(suppliers),
            "high_risk_suppliers": len([s for s in suppliers if s.get("country") in ["China", "DRC"]]),
            "material_dependencies": self._analyze_dependencies(suppliers, materials)
        }
        state.context["analysis"] = analysis
        return {"analysis_complete": True, "analysis": analysis}
    
    async def _reason(self, state: AgentState) -> Dict:
        analysis = state.context.get("analysis", {})
        high_risk = analysis.get("high_risk_suppliers", 0)
        total = analysis.get("total_suppliers", 1)
        risk_score = min(100, (high_risk / total) * 100 + 15)
        
        reasoning = {
            "overall_risk_score": round(risk_score, 1),
            "supplier_dependency_score": round(risk_score * 0.8, 1),
            "geopolitical_exposure": round((high_risk / max(1, total)) * 100, 1),
            "material_bottlenecks": ["Lithium", "Cobalt"] if risk_score > 50 else [],
            "alternative_suppliers_available": 3 - high_risk if high_risk < 3 else 0,
            "resilience_score": round(100 - risk_score, 1)
        }
        state.context["reasoning"] = reasoning
        state.confidence = 0.82
        return {"reasoning_complete": True, "reasoning": reasoning}
    
    async def _execute(self, state: AgentState) -> Dict:
        analysis = state.context.get("analysis", {})
        reasoning = state.context.get("reasoning", {})
        
        output = {
            "risk_assessment": {
                "overall_risk_score": reasoning.get("overall_risk_score", 0),
                "supplier_risk": [
                    {"supplier": s["name"], "risk_score": round(np.random.uniform(20, 80), 1), 
                     "materials": s["materials"], "country": s["country"]}
                    for s in analysis.get("suppliers", [])
                ],
                "geopolitical_exposure": reasoning.get("geopolitical_exposure", 0),
                "resilience_score": reasoning.get("resilience_score", 0)
            },
            "traceability": {
                "materials_tracked": analysis.get("materials", []),
                "traceability_score": round(100 - reasoning.get("overall_risk_score", 0) * 0.6, 1),
                "supply_chain_steps": 8,
                "quality_events": 3,
                "compliance_status": "partial"
            },
            "supply_chain_graph": {
                "nodes": len(analysis.get("suppliers", [])) + len(analysis.get("materials", [])),
                "edges": sum(len(s.get("materials", [])) for s in analysis.get("suppliers", [])),
                "central_suppliers": ["CATL", "LG Energy Solution"],
                "bottleneck_materials": reasoning.get("material_bottlenecks", []),
                "risk_hotspots": ["China", "DRC"],
                "alternative_suppliers": [
                    {"material": "Lithium", "alternatives": ["Albemarle (Chile)", "SQM (Chile)"]},
                    {"material": "Cobalt", "alternatives": ["Glencore (Australia)", "Vale (Canada)"]}
                ]
            },
            "alternative_suppliers": [
                {"supplier": "Albemarle", "country": "Chile", "materials": ["Lithium"], "risk_score": 25},
                {"supplier": "Glencore", "country": "Australia", "materials": ["Cobalt", "Nickel"], "risk_score": 20},
                {"supplier": "SQM", "country": "Chile", "materials": ["Lithium"], "risk_score": 15}
            ]
        }
        state.output = output
        return {"execution_complete": True, "output": output}
    
    def _analyze_dependencies(self, suppliers: list, materials: list) -> dict:
        deps = {}
        for mat in materials:
            deps[mat] = len([s for s in suppliers if mat in s.get("materials", [])])
        return deps


class ManufacturingAgent(BaseAgent):
    """Agent for Manufacturing Quality Intelligence - Module 4."""
    
    def __init__(self, config: Dict = None):
        super().__init__("manufacturing_agent", config)
    
    async def _analyze(self, state: AgentState) -> Dict:
        data = state.context.get("manufacturing_data", {})
        analysis = {
            "plant_id": data.get("plant_id", "PLT-001"),
            "daily_throughput": data.get("throughput", 500),
            "current_yield": data.get("yield_rate", 95.5),
            "defect_rate": data.get("defect_rate", 2.3),
            "batches_today": data.get("batches", 25),
            "oee": data.get("oee", 82.5)
        }
        state.context["analysis"] = analysis
        return {"analysis_complete": True, "analysis": analysis}
    
    async def _reason(self, state: AgentState) -> Dict:
        analysis = state.context.get("analysis", {})
        yield_rate = analysis.get("current_yield", 95)
        defect_rate = analysis.get("defect_rate", 2.3)
        
        quality_score = yield_rate - defect_rate * 2
        spc_alerts = [m for m in ["voltage", "temperature", "pressure"] if np.random.random() > 0.7]
        
        reasoning = {
            "quality_score": round(max(0, quality_score), 1),
            "first_pass_yield": round(yield_rate - defect_rate, 1),
            "cpk_score": round((yield_rate - defect_rate) / 15, 2),
            "spc_alerts": spc_alerts,
            "root_causes": ["electrode coating" if "voltage" in spc_alerts else None, 
                           "cell assembly" if "temperature" in spc_alerts else None],
            "predicted_defect_rate": round(defect_rate * (1 + 0.05), 2)
        }
        reasoning["root_causes"] = [r for r in reasoning["root_causes"] if r]
        state.context["reasoning"] = reasoning
        state.confidence = 0.88
        return {"reasoning_complete": True, "reasoning": reasoning}
    
    async def _execute(self, state: AgentState) -> Dict:
        analysis = state.context.get("analysis", {})
        reasoning = state.context.get("reasoning", {})
        
        output = {
            "quality_dashboard": {
                "yield_rate": analysis.get("current_yield", 95),
                "defect_rate": analysis.get("defect_rate", 2.3),
                "first_pass_yield": reasoning.get("first_pass_yield", 93),
                "throughput": analysis.get("daily_throughput", 500),
                "oee": analysis.get("oee", 82.5),
                "quality_score": reasoning.get("quality_score", 90)
            },
            "defect_analysis": {
                "defects_found": int(analysis.get("daily_throughput", 500) * analysis.get("defect_rate", 2.3) / 100),
                "common_defects": ["cell_short", "thermal_runaway", "capacity_fade"],
                "root_cause_analysis": {
                    "primary": "electrode_inhomogeneity",
                    "contributing": ["temperature_variance", "pressure_variance"],
                    "confidence": 0.85
                }
            },
            "spc_monitoring": {
                "parameters": ["voltage", "temperature", "pressure", "capacity", "resistance"],
                "alerts": reasoning.get("spc_alerts", []),
                "cpk_values": {"voltage": 1.2, "temperature": 1.5, "pressure": 0.9, "capacity": 1.8, "resistance": 1.3}
            },
            "traceability": {
                "vin_mapping": {f"VIN-{i:05d}": f"PACK-{i:04d}" for i in range(1, 21)},
                "battery_pack_traceability": {
                    "cell_suppliers": ["CATL", "LG"],
                    "batch_numbers": [f"BATCH-{i:04d}" for i in range(1, 6)],
                    "bms_version": "BMS-v4.2"
                }
            },
            "predictions": {
                "predicted_defect_rate": reasoning.get("predicted_defect_rate", 2.4),
                "quality_trend": "improving" if reasoning.get("quality_score", 90) > 90 else "stable",
                "recommended_actions": [
                    "Calibrate electrode coating machine",
                    "Review thermal management in cell assembly",
                    "Increase SPC sampling frequency"
                ]
            }
        }
        state.output = output
        return {"execution_complete": True, "output": output}


class ProcurementAgent(BaseAgent):
    """Agent for Procurement Intelligence."""
    
    def __init__(self, config: Dict = None):
        super().__init__("procurement_agent", config)
    
    async def _analyze(self, state: AgentState) -> Dict:
        data = state.context.get("procurement_data", {})
        analysis = {
            "annual_procurement_budget": data.get("budget", 50000000),
            "vehicles_needed": data.get("vehicles", 50),
            "preferred_oems": data.get("oems", ["Tata Motors", "Mahindra", "Ashok Leyland"]),
            "urgency": data.get("urgency", "high"),
            "current_suppliers": 3
        }
        state.context["analysis"] = analysis
        return {"analysis_complete": True, "analysis": analysis}
    
    async def _reason(self, state: AgentState) -> Dict:
        analysis = state.context.get("analysis", {})
        budget = analysis.get("annual_procurement_budget", 50000000)
        vehicles = analysis.get("vehicles_needed", 50)
        cost_per_vehicle = budget / max(1, vehicles)
        
        reasoning = {
            "optimal_quantity": int(budget / (cost_per_vehicle * 0.85)),
            "volume_discount_eligible": vehicles > 20,
            "best_oems": ["Tata Motors EV", "Mahindra Electric"],
            "recommended_contract": "3-year service contract with 15% volume discount",
            "total_cost_estimate": round(cost_per_vehicle * vehicles, 2),
            "savings_potential": 15
        }
        state.context["reasoning"] = reasoning
        state.confidence = 0.80
        return {"reasoning_complete": True, "reasoning": reasoning}
    
    async def _execute(self, state: AgentState) -> Dict:
        analysis = state.context.get("analysis", {})
        reasoning = state.context.get("reasoning", {})
        
        output = {
            "procurement_plan": {
                "vehicles": analysis.get("vehicles_needed", 50),
                "recommended_oem": reasoning.get("best_oems", ["Tata Motors EV"])[0],
                "total_cost": reasoning.get("total_cost_estimate", 0),
                "volume_discount": 15 if reasoning.get("volume_discount_eligible") else 0,
                "delivery_timeline_days": 180
            },
            "oem_comparison": [
                {"oem": "Tata Motors EV", "score": 92, "cost": 1200000, "range_km": 250, "payload_kg": 3000},
                {"oem": "Mahindra Electric", "score": 85, "cost": 1100000, "range_km": 220, "payload_kg": 2800},
                {"oem": "Ashok Leyland EV", "score": 78, "cost": 1300000, "range_km": 200, "payload_kg": 3500}
            ],
            "recommendation": f"Procure {reasoning.get('optimal_quantity', 50)} vehicles from Tata Motors EV with 15% volume discount, 5-year warranty, and comprehensive service contract."
        }
        state.output = output
        return {"execution_complete": True, "output": output}