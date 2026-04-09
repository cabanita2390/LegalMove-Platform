import base64
import os
from dotenv import load_dotenv
from langchain_openai import ChatOpenAI
from langchain_core.messages import HumanMessage

from utils.logger import custom_logger as logger

load_dotenv()

# Inicializamos el modelo GPT-4o Vision
# Usamos una temperatura baja para mayor consistencia en el análisis legal
llm = ChatOpenAI(model="gpt-4o", temperature=0)

def encode_image(image_path: str) -> str:
    """Codifica una imagen local en base64."""
    with open(image_path, "rb") as image_file:
        return base64.b64encode(image_file.read()).decode("utf-8")

async def parse_contract_image(base64_image: str, prompt: str) -> str:
    """ Envia una imagen base64 a GPT-4o Vision con un prompt específico. """
    
    logger.info(f"Enviando imagen al LLM (Vision). Prompt: {prompt[:100]}...")
    logger.debug(f"Detalle de la solicitud Vision - Imagen: [BASE64_DATA_HIDDEN], Prompt: {prompt}")

    response = await llm.ainvoke([
        HumanMessage(
            content=[
                {"type": "text", "text": prompt},
                {
                    "type": "image_url",
                    "image_url": {
                        "url": f"data:image/jpeg;base64,{base64_image}"
                    },
                },
            ]
        )
    ])
    
    logger.info("Respuesta de Vision recibida exitosamente.")
    logger.debug(f"Contenido de la respuesta de Vision: {response.content[:500]}...")
    
    return response.content
