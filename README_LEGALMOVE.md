# Instrucciones de Ejecución: LegalMove

Sigue estos pasos para poner en marcha la plataforma:

## 1. Requisitos Previos
Asegúrate de tener instaladas las dependencias necesarias en ambos directorios.

### Backend (FastAPI + LangGraph)
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

### Frontend (Next.js)
```bash
cd frontend
npm install
```

## 2. Configuración de Variables de Entorno
Crea o edita el archivo `.env` en la raíz (o dentro de `backend/`) con lo siguiente:
```env
OPENAI_API_KEY=tu_api_key_aqui
LANGFUSE_PUBLIC_KEY=pk-lf-...
LANGFUSE_SECRET_KEY=sk-lf-...
LANGFUSE_HOST=https://cloud.langfuse.com
```

## 3. Ejecución

### Iniciar Backend
Desde la carpeta `backend`:
```bash
python src/main.py
```
El servidor correrá en `http://localhost:8000`.

### Iniciar Frontend
Desde la carpeta `frontend`:
```bash
npm run dev
```
La aplicación estará disponible en `http://localhost:3000`.

## 4. Uso
1. Abre tu navegador en `http://localhost:3000`.
2. Sube una imagen del **Contrato Original**.
3. Sube una imagen de la **Enmienda**.
4. Haz clic en **Iniciar Comparación**.
5. Observa el estado del agente en el sidebar y revisa el reporte generado.
