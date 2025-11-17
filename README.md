# OCR API

API de OCR (Reconocimiento Óptico de Caracteres) con autenticación básica, integración con Google Cloud Vision y OpenAI.

## Características

- OCR de imágenes usando Google Cloud Vision
- Procesamiento con OpenAI
- Autenticación básica (Basic Auth)
- Soporte para upload de archivos
- Dockerizado para fácil despliegue

## Requisitos

- Node.js 18 o superior
- Cuenta de Google Cloud con Vision API habilitada
- API Key de OpenAI
- Docker (opcional)

## Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/hectorcanaimero/OCR.git
cd OCR
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Copia el archivo `.env.example` a `.env`:

```bash
cp .env.example .env
```

Edita el archivo `.env` con tus credenciales:

```env
PORT=14300
OPENAI_API_KEY=tu_api_key_de_openai
AUTH_USERNAME=tu_usuario
AUTH_PASSWORD=tu_contraseña_segura
```

### 4. Ejecutar la aplicación

```bash
node index.js
```

La API estará disponible en `http://localhost:14300`

## Uso con Docker

### Opción 1: Usar la imagen desde GitHub Container Registry

La imagen se construye automáticamente con GitHub Actions y está disponible en GitHub Container Registry:

```bash
# Descargar y ejecutar la imagen publicada
docker run -d \
  -p 14300:14300 \
  -e PORT=14300 \
  -e OPENAI_API_KEY=tu_api_key \
  -e AUTH_USERNAME=admin \
  -e AUTH_PASSWORD=tu_contraseña \
  --name ocr-api \
  ghcr.io/hectorcanaimero/ocr:latest
```

O usando un archivo `.env`:

```bash
docker run -d \
  -p 14300:14300 \
  --env-file .env \
  --name ocr-api \
  ghcr.io/hectorcanaimero/ocr:latest
```

### Opción 2: Construir la imagen localmente

```bash
# Construir la imagen
docker build -t ocr-api .

# Ejecutar el contenedor
docker run -d \
  -p 14300:14300 \
  --env-file .env \
  --name ocr-api \
  ocr-api
```

### Comandos útiles de Docker

```bash
# Ver logs
docker logs ocr-api

# Ver logs en tiempo real
docker logs -f ocr-api

# Detener el contenedor
docker stop ocr-api

# Iniciar el contenedor
docker start ocr-api

# Reiniciar el contenedor
docker restart ocr-api

# Eliminar el contenedor
docker rm ocr-api

# Ver contenedores en ejecución
docker ps
```

## Endpoints

### POST /api/v1/ocr

Procesa una imagen con OCR.

**Autenticación:** Basic Auth requerida

**Headers:**
```
Authorization: Basic <base64(username:password)>
```

**Body (multipart/form-data):**
- `file`: Archivo de imagen
- `type`: Tipo de procesamiento (ej: "image")

**Ejemplo con curl:**

```bash
curl -X POST http://localhost:14300/api/v1/ocr \
  -u admin:tu_contraseña \
  -F "file=@imagen.jpg" \
  -F "type=image"
```

**Respuesta exitosa:**

```json
{
  "payload": {
    // Datos del OCR
  }
}
```

**Respuesta no autorizada:**

```json
{
  "error": "Unauthorized",
  "message": "Acceso denegado. Credenciales inválidas."
}
```

## Estructura del Proyecto

```
ocr/
├── src/
│   ├── controllers/
│   │   └── ocr.js          # Controladores de rutas
│   ├── middleware/
│   │   └── auth.js         # Middleware de autenticación
│   ├── providers/
│   │   ├── cloud-vision.js # Cliente de Google Vision
│   │   └── openai.js       # Cliente de OpenAI
│   ├── routes/
│   │   ├── index.js        # Router principal
│   │   └── ocr.js          # Rutas de OCR
│   └── services/
│       ├── config.service.js # Configuración
│       ├── llm.service.js    # Servicio LLM
│       └── ocr.service.js    # Servicio OCR
├── .env.example
├── .gitignore
├── Dockerfile
├── index.js                # Punto de entrada
└── package.json
```

## Seguridad

- Nunca subas tu archivo `.env` al repositorio
- Usa contraseñas seguras para Basic Auth
- Mantén tus API Keys seguras
- Considera usar HTTPS en producción

## Licencia

ISC
