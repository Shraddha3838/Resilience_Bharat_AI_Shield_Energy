const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

interface ApiResponse<T> {
  data?: T
  error?: string
  loading: boolean
}

class ApiClient {
  private baseUrl: string

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl
  }

  private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    })

    if (!response.ok) {
      const error = await response.text()
      throw new Error(error || `HTTP ${response.status}`)
    }

    return response.json()
  }

  // Health & Status
  async healthCheck() {
    return this.request<{ status: string; service: string; version: string }>('/health')
  }

  async systemStatus() {
    return this.request<any>('/status')
  }

  // Battery APIs
  async predictBatteryHealth(data: any) {
    return this.request<any>('/api/v1/battery/health', { method: 'POST', body: JSON.stringify(data) })
  }

  async recommendCharging(data: any) {
    return this.request<any>('/api/v1/battery/charging', { method: 'POST', body: JSON.stringify(data) })
  }

  async predictDegradation(data: any) {
    return this.request<any>('/api/v1/battery/degradation', { method: 'POST', body: JSON.stringify(data) })
  }

  // Fleet APIs
  async analyzeElectrification(data: any) {
    return this.request<any>('/api/v1/fleet/electrification', { method: 'POST', body: JSON.stringify(data) })
  }

  async getProcurementRecommendation(data: any) {
    return this.request<any>('/api/v1/fleet/procurement', { method: 'POST', body: JSON.stringify(data) })
  }

  // Supply Chain APIs
  async analyzeSupplyChainRisk(data: any) {
    return this.request<any>('/api/v1/supply-chain/risk', { method: 'POST', body: JSON.stringify(data) })
  }

  async getSupplyChainGraph() {
    return this.request<any>('/api/v1/supply-chain/graph')
  }

  // Manufacturing APIs
  async analyzeManufacturingQuality(data: any) {
    return this.request<any>('/api/v1/manufacturing/quality', { method: 'POST', body: JSON.stringify(data) })
  }

  async getManufacturingKPIs() {
    return this.request<any>('/api/v1/manufacturing/kpi')
  }

  // Carbon APIs
  async trackEmissions(data: any) {
    return this.request<any>('/api/v1/carbon/emissions', { method: 'POST', body: JSON.stringify(data) })
  }

  async getCarbonDashboard() {
    return this.request<any>('/api/v1/carbon/dashboard')
  }

  // Maintenance APIs
  async optimizeMaintenance(data: any) {
    return this.request<any>('/api/v1/maintenance/schedule', { method: 'POST', body: JSON.stringify(data) })
  }

  async getMaintenanceStatus() {
    return this.request<any>('/api/v1/maintenance/status')
  }

  // Agent Orchestration APIs
  async orchestrateAgents(request: any) {
    return this.request<any>('/api/v1/orchestrate', { method: 'POST', body: JSON.stringify(request) })
  }

  async coordinateResponse(request: any) {
    return this.request<any>('/api/v1/coordinate', { method: 'POST', body: JSON.stringify(request) })
  }

  // Executive & Planning APIs
  async getExecutiveReport() {
    return this.request<any>('/api/v1/executive/report')
  }

  async getKPITrends() {
    return this.request<any>('/api/v1/executive/kpis')
  }

  async createStrategicPlan(params: any) {
    return this.request<any>('/api/v1/planner/strategic-plan', { method: 'POST', body: JSON.stringify(params) })
  }

  async runWhatIf(params: any) {
    return this.request<any>('/api/v1/planner/what-if', { method: 'POST', body: JSON.stringify(params) })
  }

  // Digital Twin APIs
  async getDigitalTwinState() {
    return this.request<any>('/api/v1/digital-twin/state')
  }

  async runSimulation(scenario: any) {
    return this.request<any>('/api/v1/digital-twin/simulate', { method: 'POST', body: JSON.stringify(scenario) })
  }

  async getTwinVisualization() {
    return this.request<any>('/api/v1/digital-twin/visualization')
  }
}

export const api = new ApiClient(API_BASE_URL)
export type { ApiResponse }