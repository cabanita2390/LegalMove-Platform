from typing import List, Optional, TypedDict
from pydantic import BaseModel, Field

# Esquema de salida estructurada para los cambios encontrados en el contrato
class ContractChange(BaseModel):
    section_name: str = Field(..., description="Nombre de la sección o cláusula afectada")
    change_type: str = Field(..., description="Tipo de cambio: Adición, Eliminación o Modificación")
    original_text: Optional[str] = Field(None, description="Texto original antes del cambio")
    amended_text: Optional[str] = Field(None, description="Texto nuevo después del cambio")
    summary: str = Field(..., description="Breve resumen del impacto legal de este cambio")
    confidence: float = Field(..., description="Puntuación de confianza del 0 al 1")

class ContractAnalysisReport(BaseModel):
    sections_changed: List[str] = Field(..., description="Lista de nombres de las secciones que sufrieron cambios")
    topics_touched: List[str] = Field(..., description="Temas legales afectados (ej. Responsabilidad, Terminación, Pagos)")
    summary_of_changes: str = Field(..., description="Resumen ejecutivo global de los cambios")
    detailed_changes: List[ContractChange] = Field(..., description="Lista detallada de cada cambio detectado")

# Definición del estado para el grafo de LangGraph
class GraphState(TypedDict):
    # Imagen original en base64
    original_image_base64: str
    # Imagen de la enmienda en base64
    amendment_image_base64: str
    # Playbook estándar (opcional)
    playbook_text: Optional[str]
    # Mapeo contextual generado por el primer agente
    context_map: Optional[dict]
    # Resultado final del análisis
    analysis_result: Optional[ContractAnalysisReport]
    # Errores encontrados durante el proceso
    error: Optional[str]
    # Pasos completados (para el sidebar del frontend)
    completed_steps: List[str]
