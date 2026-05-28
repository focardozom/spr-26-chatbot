# IBEM Chat

Simulador de entrevistas con adolescentes colombianos generados por IA. Herramienta de investigación para practicar entrevistas sobre consumo de sustancias.

## Requisitos

- Node.js 18+
- Una API key de OpenAI

No se requiere base de datos ni configuración externa.

## Instalación

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). Al iniciar, ingresa tu API key de OpenAI en la pantalla de configuración.

## Uso

1. Ingresa tu API key de OpenAI al abrir la aplicación.
2. Se genera automáticamente un perfil de adolescente simulado.
3. Conduce la entrevista escribiendo mensajes en el chat.
4. El panel lateral muestra el perfil de consumo de sustancias (ground truth).
5. Puedes guardar la conversación en el navegador con el botón "Guardar conversación".

## Variables de entorno (opcionales)

Puedes crear un archivo `.env.local` con:

```
OPENAI_API_KEY=sk-...       # Opcional: evita ingresar la key manualmente
OPENAI_MODEL=gpt-4.1        # Modelo a usar (por defecto: gpt-4.1)
```

Si defines `OPENAI_API_KEY` en el entorno, la aplicación funcionará sin pedir la key en pantalla.

## Producción

```bash
npm run build
npm start
```
