import sys
from loguru import logger

def setup_logger():
    """
    Configura loguru para una salida limpia y profesional.
    """
    # Eliminamos el logger por defecto
    logger.remove()
    
    # Agregamos un nuevo manejador para la consola con formato personalizado
    logger.add(
        sys.stderr,
        format="<green>{time:YYYY-MM-DD HH:mm:ss}</green> | <level>{level: <8}</level> | <cyan>{file}</cyan>:<cyan>{function}</cyan>:<cyan>{line}</cyan> - <level>{message}</level>",
        level="DEBUG",
        colorize=True
    )
    
    # También podemos guardar en un archivo si fuera necesario
    logger.add(
        "logs/app.log",
        rotation="10 MB",
        retention="10 days",
        level="DEBUG",
        format="{time:YYYY-MM-DD HH:mm:ss} | {level: <8} | {name}:{function}:{line} - {message}"
    )

    return logger

# Exportamos la instancia configurada
setup_logger()
custom_logger = logger
