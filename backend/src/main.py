import os
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List
import uvicorn
from dotenv import load_dotenv

from models import GraphState, ContractAnalysisReport
from agents.graph import contract_workflow
from utils.logger import custom_logger as logger

# Observabilidad con Langfuse
from langfuse.langchain import CallbackHandler

load_dotenv()

app = FastAPI(title="LegalMove API", description="AI Multi-Agent Contract Comparison Platform")

# Configuración de CORS para permitir peticiones desde el frontend (Next.js)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # En producción, especificar el dominio real
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Inicializamos el handler de Langfuse si las credenciales están presentes
langfuse_handler = None
if os.getenv("LANGFUSE_PUBLIC_KEY"):
    langfuse_handler = CallbackHandler()

class AnalysisRequest(BaseModel):
    original_image: str # Base64
    amendment_image: str # Base64
    playbook: Optional[str] = None

@app.get("/")
async def root():
    logger.info("Solicitud recibida en la raíz (/).")
    return {"message": "LegalMove AI Backend is running."}

@app.post("/analyze", response_model=ContractAnalysisReport)
async def analyze_contract(request: AnalysisRequest):
    """
    Endpoint principal para iniciar el flujo de análisis multi-agente.
    """
    logger.info("Iniciando nuevo proceso de análisis de contrato.")
    try:
        # Preparamos el estado inicial para LangGraph
        initial_state: GraphState = {
            "original_image_base64": request.original_image,
            "amendment_image_base64": request.amendment_image,
            "playbook_text": request.playbook,
            "context_map": None,
            "analysis_result": None,
            "error": None,
            "completed_steps": []
        }
        
        # Ejecutamos el grafo de LangGraph
        # Pasamos el callback de Langfuse para trazabilidad automática
        config = {"callbacks": [langfuse_handler]} if langfuse_handler else {}
        
        final_state = await contract_workflow.ainvoke(initial_state, config=config)
        
        if final_state.get("error"):
            raise HTTPException(status_code=500, detail=final_state["error"])
            
        if not final_state.get("analysis_result"):
            raise HTTPException(status_code=500, detail="El análisis no generó resultados.")
            
        return final_state["analysis_result"]

    except Exception as e:
        logger.error(f"Error en el proceso de análisis: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True, app_dir="src")
