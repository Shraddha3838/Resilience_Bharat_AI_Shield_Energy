"""Agent system models for multi-agent orchestration."""
from datetime import datetime
from typing import Optional, List, Dict, Any
from pydantic import BaseModel, Field


class AgentState(BaseModel):
    """Agent state for LangGraph orchestration."""
    agent_id: str
    agent_type: str
    status: str = Field(..., pattern="^(idle|running|completed|failed|waiting)$")
    current_task: Optional[str]
    context: Dict[str, Any]
    memory: List[Dict[str, Any]]
    output: Optional[Dict[str, Any]]
    confidence: float
    started_at: Optional[datetime]
    completed_at: Optional[datetime]
    error: Optional[str]


class AgentAction(BaseModel):
    """Agent action definition."""
    action_id: str
    agent_type: str
    action_type: str
    parameters: Dict[str, Any]
    priority: int
    dependencies: List[str]
    timeout: int
    retry_count: int
    status: str


class AgentResponse(BaseModel):
    """Agent response with explanation and confidence."""
    agent_type: str
    response_type: str
    data: Dict[str, Any]
    explanation: str
    confidence: float
    reasoning: str
    alternatives: Optional[List[Dict]]
    warnings: Optional[List[str]]
    metadata: Dict[str, Any]


class OrchestrationPlan(BaseModel):
    """Orchestration plan for multi-agent coordination."""
    plan_id: str
    objective: str
    agents_required: List[str]
    execution_order: List[str]
    parallel_tasks: List[List[str]]
    dependencies: Dict[str, List[str]]
    estimated_duration: int
    fallback_strategy: str
    status: str


class AgentMessage(BaseModel):
    """Message between agents."""
    message_id: str
    from_agent: str
    to_agent: str
    message_type: str
    content: Dict[str, Any]
    timestamp: datetime
    requires_response: bool
    response_to: Optional[str]


class CoordinatorState(BaseModel):
    """Coordinator agent state."""
    active_agents: Dict[str, AgentState]
    pending_tasks: List[Dict]
    completed_tasks: List[Dict]
    failed_tasks: List[Dict]
    current_plan: Optional[OrchestrationPlan]
    system_health: Dict[str, float]
    metrics: Dict[str, Any]