"""EVIntel AI - Enterprise AI Platform Main Application."""
import uvicorn
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from contextlib import asynccontextmanager

from .core.config import settings
from .agents import (
    BatteryAgent, FleetAgent, MaintenanceAgent, CarbonAgent,
    SupplierAgent, ManufacturingAgent, ProcurementAgent,
    AgentOrchestrator, ExecutiveAgent, PlannerAgent, CoordinatorAgent
)


# Global agent instances
orchestrator = AgentOrchestrator()
battery_agent = BatteryAgent()
fleet_agent = FleetAgent()
maintenance_agent = MaintenanceAgent()
carbon_agent = CarbonAgent()
supplier_agent = SupplierAgent()
manufacturing_agent = ManufacturingAgent()
procurement_agent = ProcurementAgent()
executive_agent = ExecutiveAgent(orchestrator)
planner_agent = PlannerAgent()
coordinator_agent = CoordinatorAgent(orchestrator)


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan manager."""
    # Startup: Register agents with orchestrator
    orchestrator.register_agent("battery_agent", battery_agent)
    orchestrator.register_agent("fleet_agent", fleet_agent)
    orchestrator.register_agent("maintenance_agent", maintenance_agent)
    orchestrator.register_agent("carbon_agent", carbon_agent)
    orchestrator.register_agent("supplier_agent", supplier_agent)
    orchestrator.register_agent("manufacturing_agent", manufacturing_agent)
    orchestrator.register_agent("procurement_agent", procurement_agent)
    
    yield
    
    # Shutdown: Cleanup if needed
    pass


app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    description=settings.APP_DESCRIPTION,
    lifespan=lifespan
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Health & Status
@app.get("/health")
async def health_check():
    """Health check endpoint."""
    return {
        "status": "healthy",
        "service": settings.APP_NAME,
        "version": settings.APP_VERSION
    }

@app.get("/status")
async def system_status():
    """Get system status."""
    return await coordinator_agent.get_system_status()


# Module 1: Battery Agent API
@app.post("/api/v1/battery/health")
async def predict_battery_health(data: dict):
    """Predict battery State of Health and remaining useful life."""
    response = await battery_agent.process(data)
    if response.response_type == "error":
        raise HTTPException(status_code=500, detail=response.explanation)
    return response.dict()

@app.post("/api/v1/battery/charging")
async def recommend_charging(data: dict):
    """Get optimal charging recommendations."""
    data["task"] = "charging_recommendation"
    response = await battery_agent.process(data)
    return response.dict()

@app.post("/api/v1/battery/degradation")
async def predict_degradation(data: dict):
    """Predict battery degradation over time."""
    data["task"] = "degradation_forecast"
    response = await battery_agent.process(data)
    return response.dict()


# Module 2: Fleet Electrification API
@app.post("/api/v1/fleet/electrification")
async def analyze_electrification(data: dict):
    """Analyze fleet electrification readiness."""
    response = await fleet_agent.process(data)
    return response.dict()

@app.post("/api/v1/fleet/procurement")
async def get_procurement_recommendation(data: dict):
    """Get procurement recommendations."""
    response = await procurement_agent.process(data)
    return response.dict()


# Module 3: Supply Chain API
@app.post("/api/v1/supply-chain/risk")
async def analyze_supply_chain_risk(data: dict):
    """Analyze supply chain risk and traceability."""
    response = await supplier_agent.process(data)
    return response.dict()

@app.get("/api/v1/supply-chain/graph")
async def get_supply_chain_graph():
    """Get supply chain knowledge graph data."""
    response = await supplier_agent.process({"task": "graph"})
    return response.dict()


# Module 4: Manufacturing API
@app.post("/api/v1/manufacturing/quality")
async def analyze_manufacturing_quality(data: dict):
    """Analyze manufacturing quality."""
    response = await manufacturing_agent.process(data)
    return response.dict()

@app.get("/api/v1/manufacturing/kpi")
async def get_manufacturing_kpis():
    """Get manufacturing KPIs."""
    response = await manufacturing_agent.process({"task": "kpi"})
    return response.dict()


# Module 5: Carbon & Net Zero API
@app.post("/api/v1/carbon/emissions")
async def track_emissions(data: dict):
    """Track carbon emissions and net zero progress."""
    response = await carbon_agent.process(data)
    return response.dict()

@app.get("/api/v1/carbon/dashboard")
async def get_carbon_dashboard():
    """Get carbon intelligence dashboard data."""
    response = await carbon_agent.process({"task": "dashboard"})
    return response.dict()


# Module 6: Maintenance API
@app.post("/api/v1/maintenance/schedule")
async def optimize_maintenance(data: dict):
    """Optimize maintenance scheduling."""
    response = await maintenance_agent.process(data)
    return response.dict()

@app.get("/api/v1/maintenance/status")
async def get_maintenance_status():
    """Get maintenance operations status."""
    response = await maintenance_agent.process({"task": "status"})
    return response.dict()


# Agent Orchestration API
@app.post("/api/v1/orchestrate")
async def orchestrate_agents(request: dict):
    """Orchestrate multi-agent workflow."""
    objective = request.get("objective", "general")
    context = request.get("context", {})
    result = await orchestrator.orchestrate(objective, context)
    return JSONResponse(content=result)

@app.post("/api/v1/coordinate")
async def coordinate_response(request: dict):
    """Coordinate response across agents."""
    query = request.get("query", "")
    context = request.get("context", {})
    result = await coordinator_agent.coordinate_response(query, context)
    return JSONResponse(content=result)


# Executive & Planning API
@app.get("/api/v1/executive/report")
async def get_executive_report():
    """Generate executive report."""
    result = await executive_agent.generate_executive_report()
    return JSONResponse(content=result)

@app.get("/api/v1/executive/kpis")
async def get_kpi_trends():
    """Get KPI trends analysis."""
    result = await executive_agent.analyze_kpi_trends()
    return JSONResponse(content=result)

@app.post("/api/v1/planner/strategic-plan")
async def create_strategic_plan(params: dict):
    """Create strategic plan."""
    result = await planner_agent.create_strategic_plan(params)
    return JSONResponse(content=result)

@app.post("/api/v1/planner/what-if")
async def run_what_if(params: dict):
    """Run what-if analysis."""
    scenario = params.get("scenario", "supplier_failure")
    parameters = params.get("parameters", {})
    result = await planner_agent.run_what_if(scenario, parameters)
    return JSONResponse(content=result)


# Digital Twin API
from .services.digital_twin import DigitalTwinService

digital_twin_service = DigitalTwinService()

@app.get("/api/v1/digital-twin/state")
async def get_digital_twin_state():
    """Get current digital twin state."""
    state = await digital_twin_service.get_current_state()
    return JSONResponse(content=state)

@app.post("/api/v1/digital-twin/simulate")
async def run_simulation(scenario: dict):
    """Run what-if simulation on digital twin."""
    result = await digital_twin_service.run_simulation(scenario)
    return JSONResponse(content=result)

@app.get("/api/v1/digital-twin/visualization")
async def get_twin_visualization():
    """Get digital twin visualization data."""
    viz = await digital_twin_service.get_visualization()
    return JSONResponse(content=viz)


if __name__ == "__main__":
    uvicorn.run(
        "app.main:app",
        host=settings.API_HOST,
        port=settings.API_PORT,
        reload=settings.DEBUG
    )