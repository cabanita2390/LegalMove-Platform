from typing import Annotated, List, Union
from langgraph.graph import StateGraph, END
from models import GraphState, ContractAnalysisReport
from image_parser import parse_contract_image
from langchain_openai import ChatOpenAI
from langchain_core.messages import SystemMessage, HumanMessage
import json
from utils.logger import custom_logger as logger

# Configuración del LLM para el procesamiento de texto estructurado
llm = ChatOpenAI(model="gpt-4o", temperature=0)

async def contextualization_node(state: GraphState) -> GraphState:
    """
    Agente 1: Analiza la estructura de ambos documentos y crea un mapa de correspondencia.
    """
    prompt = """
    Actúa como un Especialista en Legal Operations. Tu tarea es mapear la estructura de dos documentos:
    1. Un Contrato Original.
    2. Una Enmienda o Contrato Modificado.

    Identifica las secciones presentes en ambos y genera un mapeo de qué secciones de la enmienda 
    reemplazan, añaden o eliminan cláusulas del original.
    
    Respuesta esperada: Un resumen textual técnico de la estructura y correspondencia.
    """
    
    # Procesamos la imagen original para extraer contexto
    original_context = await parse_contract_image(state["original_image_base64"], "Extrae la estructura y cláusulas de este contrato original.")
    # Procesamos la enmienda
    amendment_context = await parse_contract_image(state["amendment_image_base64"], "Extrae la estructura y cláusulas de esta enmienda.")
    
    # Combinamos para que el LLM genere el mapa
    combined_prompt = f"Contrato Original:\n{original_context}\n\nEnmienda:\n{amendment_context}\n\nMapea las diferencias estructurales."
    
    logger.info("Agente 1: Iniciando contextualización...")
    logger.debug(f"Prompt enviado al LLM (Agente 1): {combined_prompt[:500]}...")
    
    response = await llm.ainvoke([SystemMessage(content=prompt), HumanMessage(content=combined_prompt)])
    
    logger.info("Agente 1: Contextualización finalizada.")
    logger.debug(f"Respuesta del LLM (Agente 1): {response.content[:500]}...")
    
    state["context_map"] = {"raw_map": response.content}
    state["completed_steps"].append("Contextualización completada")
    return state

async def extraction_node(state: GraphState) -> GraphState:
    """
    Agente 2: Extrae los cambios específicos basándose en el mapa del Agente 1.
    """
    prompt = """
    Actúa como un Abogado Senior de Contratos. Basándote en el mapa de contexto proporcionado, 
    identifica exactamente qué ha cambiado. 
    
    Debes rastrear:
    - Secciones cambiadas.
    - Temas legales tocados.
    - Detalles de cada cambio (Original vs Enmienda).
    - Puntuación de confianza (0.0 a 1.0).

    IMPORTANTE: Tu respuesta debe ser un objeto JSON que cumpla con el esquema ContractAnalysisReport.
    """
    
    context_map = state["context_map"]["raw_map"]
    
    # Usamos el LLM con salida estructurada
    structured_llm = llm.with_structured_output(ContractAnalysisReport)
    
    logger.info("Agente 2: Iniciando extracción de cambios estructurada...")
    query = f"Mapa de Contexto: {context_map}\nGenera el reporte detallado."
    logger.debug(f"Query enviado al LLM (Agente 2): {query[:500]}...")
    
    analysis = await structured_llm.ainvoke([
        SystemMessage(content=prompt),
        HumanMessage(content=query)
    ])
    
    logger.info("Agente 2: Extracción finalizada.")
    logger.debug(f"Resultado del análisis (Agente 2): {json.dumps(analysis.dict() if hasattr(analysis, 'dict') else str(analysis), indent=2)[:500]}...")
    
    state["analysis_result"] = analysis
    state["completed_steps"].append("Extracción de cambios finalizada")
    return state

# Definición del flujo del Grafo
def create_graph():
    workflow = StateGraph(GraphState)

    # Añadimos los nodos
    workflow.add_node("contextualizer", contextualization_node)
    workflow.add_node("extractor", extraction_node)

    # Definimos las conexiones (Edge)
    workflow.set_entry_point("contextualizer")
    workflow.add_edge("contextualizer", "extractor")
    workflow.add_edge("extractor", END)

    return workflow.compile()

# Instanciamos el grafo ejecutable
contract_workflow = create_graph()
