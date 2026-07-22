"""Manufacturing quality intelligence models."""
from datetime import datetime
from typing import Optional, List, Dict
from pydantic import BaseModel, Field


class QualityInspection(BaseModel):
    """AI quality inspection model."""
    inspection_id: str
    batch_id: str
    timestamp: datetime
    inspection_type: str
    defect_detected: bool
    defect_type: Optional[str]
    defect_severity: Optional[str]
    defect_location: Optional[str]
    inspection_result: str
    confidence_score: float
    ai_model_used: str
    inspection_duration_ms: int
    image_url: Optional[str]


class DefectRecord(BaseModel):
    """Defect record with root cause analysis."""
    defect_id: str
    batch_id: str
    component_id: str
    defect_type: str
    severity: str
    root_cause: str
    root_cause_category: str
    detected_by: str
    detection_stage: str
    timestamp: datetime
    corrective_action: str
    preventive_action: str
    recurrence_probability: float
    cost_impact: float


class SPCMetric(BaseModel):
    """Statistical Process Control metric."""
    metric_id: str
    station_id: str
    parameter: str
    value: float
    upper_control_limit: float
    lower_control_limit: float
    mean: float
    std_dev: float
    cpk: float
    out_of_control: bool
    trend: str
    timestamp: datetime


class ManufacturingKPI(BaseModel):
    """Manufacturing KPI dashboard model."""
    plant_id: str
    timestamp: datetime
    yield_rate: float
    defect_rate: float
    first_pass_yield: float
    throughput: int
    cycle_time: float
    oee: float
    scrap_rate: float
    rework_rate: float
    downtime_percentage: float
    quality_score: float
    schedule_adherence: float


class BatteryPackTraceability(BaseModel):
    """Battery pack traceability with VIN mapping."""
    pack_id: str
    vin: str
    production_date: datetime
    plant_id: str
    assembly_line: str
    cell_supplier: str
    cell_batch_numbers: List[str]
    bms_firmware_version: str
    test_results: Dict
    quality_certificate: str
    warranty_start: datetime
    warranty_end: datetime


class RootCauseAnalysis(BaseModel):
    """Root cause analysis result."""
    analysis_id: str
    defect_id: str
    root_causes: List[Dict]
    contributing_factors: List[str]
    causal_chain: List[str]
    recommended_actions: List[str]
    similar_incidents: List[Dict]
    prevention_strategies: List[str]
    confidence: float