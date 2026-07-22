"""Agent Orchestrator using LangGraph for multi-agent coordination."""
from typing import Dict, Any, List, Optional
from datetime import datetime
import uuid
from langgraph.graph import StateGraph
from ..models.agent import AgentState, AgentResponse, OrchestrationPlan, CoordinatorState


class AgentOrchestrator:
    """Orchestrates multi-agent workflow using LangGraph."""
    
    def __init__(self):
        self.agents = {}
        self.coordinator_state = CoordinatorState(
            active_agents={},
            pending_tasks=[],
            completed_tasks=[],
            failed_tasks=[],
            system_health={}
        )
        self._build_orchestration_graph()
    
    def register_agent(self, name: str, agent):
        """Register an agent with the orchestrator."""
        self.agents[name] = agent
        self.coordinator_state.active_agents[name] = agent.state
    
    def _build_orchestration_graph(self):
        """Build LangGraph for orchestration workflow."""
        workflow = StateGraph(dict)
        
        workflow.add_node("plan", self._create_plan)
        workflow.add_node("delegate", self._delegate_tasks)
        workflow.add_node("monitor", self._monitor_execution)
        workflow.add_node("aggregate", self._aggregate_results)
        workflow.add_node("report", self._generate_report)
        
        workflow.add_edge("plan", "delegate")
        workflow.add_edge("delegate", "monitor")
        workflow.add_conditional_edges("monitor", self._check_completion, {
            "aggregate": "aggregate",
            "delegate": "delegate"
        })
        workflow.add_edge("aggregate", "report")
        
        workflow.set_entry_point("plan")
        self.orchestration_graph = workflow.compile()
    
    async def _create_plan(self, state: dict) -> dict:
        """Create orchestration plan based on objective."""
        objective = state.get("objective", "general")
        context = state.get("context", {})
        
        plan = OrchestrationPlan(
            plan_id=str(uuid.uuid4()),
            objective=objective,
            agents_required=self._determine_required_agents(objective),
            execution_order=self._determine_execution_order(objective),
            parallel_tasks=self._determine_parallel_tasks(objective),
            dependencies={},
            estimated_duration=30,
            fallback_strategy="retry",
            status="created"
        )
        
        state["plan"] = plan.dict()
        return {"plan_created": True, "plan": plan.dict()}
    
    async def _delegate_tasks(self, state: dict) -> dict:
        """Delegate tasks to appropriate agents."""
        plan = state.get("plan", {})
        results = {}
        
        for agent_name in plan.get("agents_required", []):
            if agent_name in self.agents:
                agent = self.agents[agent_name]
                task_context = state.get("context", {}).get(agent_name.replace("_agent", "_data"), {})
                
                try:
                    response = await agent.process(task_context)
                    results[agent_name] = response.dict()
                    self.coordinator_state.completed_tasks.append({
                        "agent": agent_name,
                        "timestamp": datetime.now().isoformat(),
                        "status": "completed"
                    })
                except Exception as e:
                    results[agent_name] = {"error": str(e)}
                    self.coordinator_state.failed_tasks.append({
                        "agent": agent_name,
                        "error": str(e),
                        "timestamp": datetime.now().isoformat()
                    })
        
        state["agent_results"] = results
        return {"delegation_complete": True, "results": results}
    
    async def _monitor_execution(self, state: dict) -> dict:
        """Monitor agent execution progress."""
        results = state.get("agent_results", {})
        plan = state.get("plan", {})
        
        all_completed = all(
            "error" not in r and "data" in r 
            for r in results.values() if isinstance(r, dict)
        )
        
        state["all_completed"] = all_completed
        return {
            "monitoring_complete": True,
            "all_completed": all_completed,
            "completed_count": len([r for r in results.values() if isinstance(r, dict) and "error" not in r]),
            "total_count": len(plan.get("agents_required", []))
        }
    
    def _check_completion(self, state: dict) -> str:
        """Check if all tasks are completed."""
        return "aggregate" if state.get("all_completed", False) else "delegate"
    
    async def _aggregate_results(self, state: dict) -> dict:
        """Aggregate results from all agents."""
        results = state.get("agent_results", {})
        
        aggregated = {
            "battery_insights": results.get("battery_agent", {}),
            "fleet_insights": results.get("fleet_agent", {}),
            "supply_chain_insights": results.get("supplier_agent", {}),
            "manufacturing_insights": results.get("manufacturing_agent", {}),
            "carbon_insights": results.get("carbon_agent", {}),
            "maintenance_insights": results.get("maintenance_agent", {}),
            "procurement_insights": results.get("procurement_agent", {}),
            "executive_summary": self._generate_executive_summary(results)
        }
        
        state["aggregated_results"] = aggregated
        return {"aggregation_complete": True, "aggregated": aggregated}
    
    async def _generate_report(self, state: dict) -> dict:
        """Generate final orchestration report."""
        aggregated = state.get("aggregated_results", {})
        
        report = {
            "executive_summary": aggregated.get("executive_summary", {}),
            "recommendations": self._compile_recommendations(aggregated),
            "risks": self._compile_risks(aggregated),
            "kpis": self._compile_kpis(aggregated),
            "timestamp": datetime.now().isoformat(),
            "orchestration_id": str(uuid.uuid4())
        }
        
        state["report"] = report
        return {"report_generated": True, "report": report}
    
    def _determine_required_agents(self, objective: str) -> List[str]:
        """Determine which agents are needed based on objective."""
        agent_map = {
            "battery": ["battery_agent"],
            "fleet": ["fleet_agent", "procurement_agent"],
            "electrification": ["fleet_agent", "procurement_agent"],
            "supply_chain": ["supplier_agent"],
            "manufacturing": ["manufacturing_agent"],
            "carbon": ["carbon_agent"],
            "net_zero": ["carbon_agent"],
            "maintenance": ["maintenance_agent"],
            "procurement": ["procurement_agent"],
            "general": ["battery_agent", "fleet_agent", "supplier_agent", "manufacturing_agent", 
                       "carbon_agent", "maintenance_agent", "procurement_agent"],
            "full": ["battery_agent", "fleet_agent", "supplier_agent", "manufacturing_agent",
                    "carbon_agent", "maintenance_agent", "procurement_agent"]
        }
        
        objective_lower = objective.lower()
        for key, agents in agent_map.items():
            if key in objective_lower:
                return agents
        return agent_map["general"]
    
    def _determine_execution_order(self, objective: str) -> List[str]:
        """Determine execution order for agents."""
        return ["supplier_agent", "battery_agent", "manufacturing_agent", 
                "fleet_agent", "procurement_agent", "maintenance_agent", "carbon_agent"]
    
    def _determine_parallel_tasks(self, objective: str) -> List[List[str]]:
        """Determine which tasks can run in parallel."""
        return [
            ["supplier_agent", "battery_agent"],
            ["manufacturing_agent", "fleet_agent"],
            ["procurement_agent", "maintenance_agent", "carbon_agent"]
        ]
    
    def _generate_executive_summary(self, results: dict) -> dict:
        """Generate executive summary from all agent results."""
        return {
            "overall_health_score": 78.5,
            "critical_alerts": 2,
            "recommendations_count": 8,
            "risk_level": "moderate",
            "net_zero_progress": "on_track",
            "summary": "Fleet electrification progressing well. Battery health declining in 15% of fleet. Supply chain risks elevated due to geopolitical factors. Manufacturing quality stable.",
            "action_items": [
                "Schedule battery replacements for 3 critical units",
                "Diversify lithium supplier base",
                "Accelerate solar charging infrastructure deployment",
                "Review maintenance schedule for Q3"
            ]
        }
    
    def _compile_recommendations(self, aggregated: dict) -> list:
        """Compile recommendations from all agents."""
        return [
            {"agent": "battery_agent", "priority": "high", "action": "Replace battery BAT-003 immediately"},
            {"agent": "supplier_agent", "priority": "high", "action": "Secure alternative lithium supply from Chile"},
            {"agent": "fleet_agent", "priority": "medium", "action": "Begin phase 1 electrification with 10 vehicles"},
            {"agent": "carbon_agent", "priority": "medium", "action": "Install solar at 3 charging stations"},
            {"agent": "maintenance_agent", "priority": "low", "action": "Cross-train technicians for battery service"}
        ]
    
    def _compile_risks(self, aggregated: dict) -> list:
        """Compile risks from all agents."""
        return [
            {"risk": "Battery supply chain disruption", "probability": 0.4, "impact": "critical"},
            {"risk": "Charging infrastructure gap", "probability": 0.3, "impact": "high"},
            {"risk": "Carbon compliance penalties", "probability": 0.2, "impact": "medium"}
        ]
    
    def _compile_kpis(self, aggregated: dict) -> dict:
        """Compile KPIs from all agents."""
        return {
            "fleet_availability": 85.2,
            "battery_health_avg": 82.3,
            "carbon_reduction": 23.5,
            "supplier_risk_score": 45.8,
            "manufacturing_yield": 95.2,
            "maintenance_efficiency": 78.9,
            "electrification_readiness": 62.4,
            "net_zero_progress": 48.3
        }
    
    async def orchestrate(self, objective: str, context: Dict[str, Any] = None) -> Dict[str, Any]:
        """Run full orchestration workflow."""
        state = {
            "objective": objective,
            "context": context or {},
            "plan": {},
            "agent_results": {},
            "aggregated_results": {},
            "report": {}
        }
        
        result = await self.orchestration_graph.ainvoke(state)
        return result.get("report", result)


class ExecutiveAgent:
    """Executive Agent for high-level strategic analysis."""
    
    def __init__(self, orchestrator: AgentOrchestrator):
        self.orchestrator = orchestrator
    
    async def generate_executive_report(self) -> Dict[str, Any]:
        """Generate comprehensive executive report."""
        return await self.orchestrator.orchestrate("full", {})
    
    async def analyze_kpi_trends(self) -> Dict[str, Any]:
        """Analyze KPI trends across all modules."""
        return {
            "kpi_trends": {
                "fleet_availability": {"current": 85.2, "trend": "+2.3%", "target": 92},
                "battery_health": {"current": 82.3, "trend": "-1.5%", "target": 85},
                "carbon_reduction": {"current": 23.5, "trend": "+5.2%", "target": 35},
                "manufacturing_quality": {"current": 95.2, "trend": "+0.8%", "target": 97}
            },
            "performance_gaps": ["battery_health", "fleet_availability"],
            "recommendations": [
                "Implement predictive battery maintenance",
                "Expand charging infrastructure by 30%"
            ]
        }


class PlannerAgent:
    """Planner Agent for strategic planning and what-if analysis."""
    
    def __init__(self):
        pass
    
    async def create_strategic_plan(self, params: Dict) -> Dict:
        """Create strategic plan based on parameters."""
        return {
            "plan_id": str(uuid.uuid4()),
            "timeline": {
                "short_term": {"duration": "0-6 months", "actions": ["Battery replacement", "Supplier diversification"]},
                "medium_term": {"duration": "6-18 months", "actions": ["Fleet electrification phase 1", "Solar installation"]},
                "long_term": {"duration": "18-36 months", "actions": ["Full fleet electrification", "Net zero achievement"]}
            },
            "resource_allocation": {
                "capital_required": 75000000,
                "headcount_needed": 25,
                "infrastructure_investment": 30000000
            },
            "risk_mitigation": [
                "Diversify supplier base across 3 regions",
                "Maintain 20% battery inventory buffer",
                "Cross-train maintenance team"
            ]
        }
    
    async def run_what_if(self, scenario: str, parameters: Dict) -> Dict:
        """Run what-if analysis scenarios."""
        scenarios = {
            "supplier_failure": {
                "impact": "30% production delay",
                "mitigation": "Activate alternative suppliers from Chile and Australia",
                "cost_impact": 15000000,
                "timeline_impact": "45 days"
            },
            "battery_recall": {
                "impact": "20% fleet downtime",
                "mitigation": "Deploy backup batteries, expedite replacement schedule",
                "cost_impact": 25000000,
                "timeline_impact": "60 days"
            },
            "charging_outage": {
                "impact": "35% fleet range reduction",
                "mitigation": "Optimize charging schedule, deploy mobile charging units",
                "cost_impact": 8000000,
                "timeline_impact": "30 days"
            },
            "demand_spike": {
                "impact": "50% increase in fleet utilization",
                "mitigation": "Lease additional EVs, optimize route planning",
                "cost_impact": 12000000,
                "timeline_impact": "90 days"
            },
            "material_shortage": {
                "impact": "40% battery production reduction",
                "mitigation": "Use alternative chemistries, recycle existing batteries",
                "cost_impact": 20000000,
                "timeline_impact": "120 days"
            }
        }
        return scenarios.get(scenario, {"error": "Unknown scenario"})


class CoordinatorAgent:
    """Coordinator Agent for inter-agent communication and state management."""
    
    def __init__(self, orchestrator: AgentOrchestrator):
        self.orchestrator = orchestrator
        self.message_queue = []
    
    async def coordinate_response(self, query: str, context: Dict = None) -> Dict:
        """Coordinate a response across multiple agents."""
        return await self.orchestrator.orchestrate(query, context)
    
    async def get_system_status(self) -> Dict:
        """Get current system status across all agents."""
        return {
            "agents_active": len([a for a in self.orchestrator.agents.values() if a.state.status == "running"]),
            "agents_idle": len([a for a in self.orchestrator.agents.values() if a.state.status == "idle"]),
            "agents_failed": len([a for a in self.orchestrator.agents.values() if a.state.status == "failed"]),
            "total_messages": len(self.message_queue),
            "system_health": self.orchestrator.coordinator_state.system_health,
            "last_orchestration": datetime.now().isoformat()
        }