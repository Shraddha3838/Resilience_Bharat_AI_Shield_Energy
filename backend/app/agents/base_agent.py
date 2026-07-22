"""Base agent class using LangGraph for state management."""
from abc import ABC, abstractmethod
from typing import Dict, Any, Optional, List
from datetime import datetime
import uuid
from langgraph.graph import StateGraph, State
from ..models.agent import AgentState, AgentAction, AgentResponse


class BaseAgent(ABC):
    """Abstract base class for all EVIntel AI agents."""
    
    def __init__(self, agent_type: str, config: Optional[Dict] = None):
        self.agent_id = str(uuid.uuid4())
        self.agent_type = agent_type
        self.config = config or {}
        self.state = AgentState(
            agent_id=self.agent_id,
            agent_type=agent_type,
            status="idle",
            context={},
            memory=[],
            confidence=0.0
        )
        self._build_graph()
    
    def _build_graph(self):
        """Build LangGraph state graph for agent workflow."""
        workflow = StateGraph(AgentState)
        
        # Add nodes for each step in the agent workflow
        workflow.add_node("analyze", self._analyze)
        workflow.add_node("reason", self._reason)
        workflow.add_node("execute", self._execute)
        workflow.add_node("validate", self._validate)
        workflow.add_node("respond", self._respond)
        
        # Define edges
        workflow.add_edge("analyze", "reason")
        workflow.add_edge("reason", "execute")
        workflow.add_edge("execute", "validate")
        workflow.add_edge("validate", "respond")
        
        # Set entry point
        workflow.set_entry_point("analyze")
        
        self.graph = workflow.compile()
    
    @abstractmethod
    async def _analyze(self, state: AgentState) -> Dict:
        """Analyze the input and context."""
        pass
    
    @abstractmethod
    async def _reason(self, state: AgentState) -> Dict:
        """Apply reasoning to generate insights."""
        pass
    
    @abstractmethod
    async def _execute(self, state: AgentState) -> Dict:
        """Execute the agent's primary function."""
        pass
    
    async def _validate(self, state: AgentState) -> Dict:
        """Validate the output and calculate confidence."""
        # Default validation - override for specific logic
        if state.output:
            state.confidence = min(1.0, state.confidence + 0.1)
        return {"confidence": state.confidence}
    
    async def _respond(self, state: AgentState) -> Dict:
        """Format and return the response."""
        return {
            "status": "completed",
            "output": state.output,
            "confidence": state.confidence
        }
    
    async def process(self, input_data: Dict[str, Any]) -> AgentResponse:
        """Process input through the agent workflow."""
        self.state.status = "running"
        self.state.current_task = input_data.get("task", "general")
        self.state.context = input_data
        self.state.started_at = datetime.now()
        
        try:
            # Execute the graph
            result = await self.graph.ainvoke(self.state)
            
            self.state.status = "completed"
            self.state.completed_at = datetime.now()
            self.state.output = result
            
            return AgentResponse(
                agent_type=self.agent_type,
                response_type="success",
                data=result or {},
                explanation=self._generate_explanation(result),
                confidence=self.state.confidence,
                reasoning=self._generate_reasoning(result),
                metadata={
                    "agent_id": self.agent_id,
                    "processing_time": str(datetime.now() - self.state.started_at),
                    "memory_size": len(self.state.memory)
                }
            )
        except Exception as e:
            self.state.status = "failed"
            self.state.error = str(e)
            return AgentResponse(
                agent_type=self.agent_type,
                response_type="error",
                data={},
                explanation=f"Agent processing failed: {str(e)}",
                confidence=0.0,
                reasoning="Error during execution",
                metadata={"error": str(e)}
            )
    
    def _generate_explanation(self, result: Any) -> str:
        """Generate human-readable explanation of results."""
        return f"{self.agent_type} analysis completed with confidence {self.state.confidence:.2f}"
    
    def _generate_reasoning(self, result: Any) -> str:
        """Generate reasoning chain for the results."""
        return f"Processed through {self.agent_type} agent workflow"
    
    def update_memory(self, entry: Dict):
        """Update agent memory with new information."""
        self.state.memory.append({
            "timestamp": datetime.now(),
            **entry
        })
        # Keep only last 100 entries
        if len(self.state.memory) > 100:
            self.state.memory = self.state.memory[-100:]
    
    def reset(self):
        """Reset agent state."""
        self.state = AgentState(
            agent_id=self.agent_id,
            agent_type=self.agent_type,
            status="idle",
            context={},
            memory=[],
            confidence=0.0
        )