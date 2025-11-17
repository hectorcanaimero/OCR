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

### 4. Configurar Google Cloud Vision

Tienes **3 opciones** para configurar las credenciales de Google Cloud:

#### Opción 1: Archivo local (desarrollo) - Por defecto

Coloca tu archivo `service_account.json` en la raíz del proyecto. Esta es la opción más simple para desarrollo local.

#### Opción 2: Variable de entorno con path (flexible)

Agrega a tu `.env`:

```env
GOOGLE_APPLICATION_CREDENTIALS=/ruta/completa/a/service_account.json
```

#### Opción 3: JSON en variable de entorno (recomendado para Docker/producción)

Esta es la mejor opción para Docker y despliegues en la nube, ya que no necesitas montar archivos:

```env
GOOGLE_CREDENTIALS_JSON='{"type":"service_account","project_id":"tu-proyecto","private_key_id":"...","private_key":"-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n","client_email":"...@....iam.gserviceaccount.com","client_id":"...","auth_uri":"https://accounts.google.com/o/oauth2/auth","token_uri":"https://oauth2.googleapis.com/token","auth_provider_x509_cert_url":"https://www.googleapis.com/oauth2/v1/certs","client_x509_cert_url":"..."}'
```

**Tip:** Para obtener el JSON en una línea:

```bash
# En Linux/Mac
cat service_account.json | jq -c

# O simplemente copia el contenido y elimina saltos de línea
```

### 5. Ejecutar la aplicación

```bash
node index.js
```

La API estará disponible en `http://localhost:14300`

## Uso con Docker

### Opción 1: Usar la imagen desde GitHub Container Registry

La imagen se construye automáticamente con GitHub Actions y está disponible en GitHub Container Registry:

#### Método A: Variables de entorno (Recomendado)

```bash
# Usando JSON de credenciales en variable de entorno
docker run -d \
  -p 14300:14300 \
  -e PORT=14300 \
  -e OPENAI_API_KEY=tu_api_key \
  -e AUTH_USERNAME=admin \
  -e AUTH_PASSWORD=tu_contraseña \
  -e GOOGLE_CREDENTIALS_JSON='{"type":"service_account","project_id":"..."}' \
  --name ocr-api \
  ghcr.io/hectorcanaimero/ocr:latest
```

#### Método B: Archivo .env (Más limpio)

```bash
docker run -d \
  -p 14300:14300 \
  --env-file .env \
  --name ocr-api \
  ghcr.io/hectorcanaimero/ocr:latest
```

#### Método C: Montar archivo service_account.json

```bash
docker run -d \
  -p 14300:14300 \
  --env-file .env \
  -v $(pwd)/service_account.json:/app/service_account.json:ro \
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

## Uso con Docker Compose (Recomendado)

Docker Compose facilita la gestión de contenedores con volúmenes y configuración persistente.

### Opción 1: Producción con docker-compose.yml

```bash
# Iniciar el servicio
docker-compose up -d

# Ver logs
docker-compose logs -f

# Detener el servicio
docker-compose down

# Reconstruir y reiniciar
docker-compose up -d --build
```

### Opción 2: Desarrollo con docker-compose.dev.yml

Para desarrollo con código fuente montado:

```bash
# Iniciar en modo desarrollo
docker-compose -f docker-compose.dev.yml up -d

# Ver logs en tiempo real
docker-compose -f docker-compose.dev.yml logs -f

# Detener
docker-compose -f docker-compose.dev.yml down
```

### Configuración de volúmenes

El `docker-compose.yml` incluye:

- **service_account.json**: Montado como solo lectura para credenciales de Google
- **uploads/**: Directorio para archivos subidos (persistente)
- **public/**: Directorio para archivos públicos (persistente)

### Variables de entorno en Docker Compose

Asegúrate de tener tu archivo `.env` configurado. Docker Compose lo leerá automáticamente:

```env
PORT=14300
OPENAI_API_KEY=tu_api_key
AUTH_USERNAME=admin
AUTH_PASSWORD=tu_contraseña
GOOGLE_CREDENTIALS_JSON='{"type":"service_account"...}'
```

### Comandos útiles de Docker Compose

```bash
# Ver estado de los servicios
docker-compose ps

# Ver logs
docker-compose logs

# Reiniciar un servicio específico
docker-compose restart ocr-api

# Ejecutar comandos dentro del contenedor
docker-compose exec ocr-api sh

# Ver uso de recursos
docker stats ocr-api

# Eliminar todo (contenedores, redes, volúmenes)
docker-compose down -v
```

### Comandos útiles de Docker (standalone)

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
