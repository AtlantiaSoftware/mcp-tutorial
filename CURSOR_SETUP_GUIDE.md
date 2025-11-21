# 🎯 Guía Visual de Setup para Cursor

Esta guía te muestra exactamente cómo configurar el MCP Server en Cursor paso a paso.

## 📋 Prerequisitos

Antes de empezar, asegúrate de tener:
- ✅ Node.js 18+ instalado (`node --version`)
- ✅ Cursor instalado
- ✅ Terminal abierta

## 🚀 Paso 1: Instalar el Proyecto

Abre tu terminal y ejecuta:

```bash
# Navega a donde quieras guardar el proyecto
cd ~/Documents/projects

# Clona el repositorio
git clone https://github.com/tu-usuario/mcp-itunes-music-helper.git

# Entra al directorio
cd mcp-itunes-music-helper

# Instala las dependencias
npm install

# Compila el proyecto
npm run build
```

**Salida esperada:**
```
✓ Compilado exitosamente
✓ Archivos generados en build/
```

## 📍 Paso 2: Obtener la Ruta Completa

Mientras estás en el directorio del proyecto:

```bash
pwd
```

**Ejemplo de salida:**
```
/Users/tunombre/Documents/projects/mcp-itunes-music-helper
```

**⚠️ IMPORTANTE:** Copia esta ruta completa, la necesitarás en el siguiente paso.

## 📝 Paso 3: Crear el Archivo de Configuración

### Opción A: Crear desde Terminal (Recomendado)

```bash
# Navega a la carpeta de configuración de Cursor
cd ~/.cursor

# Si no existe, créala
mkdir -p ~/.cursor

# Crea el archivo de configuración
touch mcp_config.json

# Abre el archivo con tu editor favorito
nano mcp_config.json
# O usa: code mcp_config.json, vim mcp_config.json, etc.
```

### Opción B: Crear desde Finder (macOS)

1. Abre Finder
2. Presiona `Cmd + Shift + G`
3. Escribe: `~/.cursor`
4. Presiona Enter
5. Si la carpeta no existe, créala
6. Crea un nuevo archivo llamado `mcp_config.json`

## 🔧 Paso 4: Agregar la Configuración

Pega este contenido en `mcp_config.json`:

```json
{
  "mcpServers": {
    "itunes-music-helper": {
      "command": "node",
      "args": [
        "PEGA_AQUI_LA_RUTA_QUE_COPIASTE/build/index.js"
      ]
    }
  }
}
```

### Ejemplo Real:

Si tu ruta del Paso 2 fue:
```
/Users/juan/Documents/projects/mcp-itunes-music-helper
```

Tu configuración debe quedar:

```json
{
  "mcpServers": {
    "itunes-music-helper": {
      "command": "node",
      "args": [
        "/Users/juan/Documents/projects/mcp-itunes-music-helper/build/index.js"
      ]
    }
  }
}
```

### ⚠️ Puntos Importantes:

1. **Usa la ruta COMPLETA** (empieza con `/`)
2. **Termina con** `/build/index.js`
3. **Verifica las comillas** estén balanceadas
4. **NO uses** `~` o rutas relativas

## ✅ Paso 5: Verificar la Configuración

Antes de continuar, verifica que el archivo es correcto:

```bash
# Verifica que el archivo existe
cat ~/.cursor/mcp_config.json

# Valida que el JSON es correcto
node -e "console.log(JSON.parse(require('fs').readFileSync(process.env.HOME + '/.cursor/mcp_config.json', 'utf8')))"
```

Si no ves errores, ¡está correcto! ✅

## 🔄 Paso 6: Reiniciar Cursor

**MUY IMPORTANTE:** Debes cerrar Cursor **completamente**, no solo cerrar la ventana.

### macOS:
1. Presiona `Cmd + Q` (o click en Cursor → Quit)
2. Espera 3 segundos
3. Abre Cursor de nuevo

### Windows:
1. Cierra todas las ventanas de Cursor
2. Abre el Task Manager (Ctrl + Shift + Esc)
3. Busca "Cursor" y asegúrate de que no esté corriendo
4. Abre Cursor de nuevo

### Linux:
1. Cierra Cursor
2. Ejecuta: `killall cursor` (opcional, por si quedó en background)
3. Abre Cursor de nuevo

## 🧪 Paso 7: Probar el MCP Server

Abre Cursor y prueba uno de estos comandos en el chat de AI:

### Prueba Básica:
```
¿Puedes buscar canciones de Coldplay usando el MCP server?
```

### ¿Qué Deberías Ver?

Si funciona correctamente:

1. **Claude reconoce la herramienta:**
   ```
   🔧 Usando la herramienta: search_songs
   ```

2. **Muestra resultados:**
   ```
   🔍 Encontradas 10 canciones para "Coldplay":

   1. Yellow - Coldplay
      💰 $1.29 | 🎸 Rock | ID: 1234567

   2. Fix You - Coldplay
      💰 $1.29 | 🎸 Alternative | ID: 2345678
   ...
   ```

### ✅ Si ves esto, ¡funciona perfecto!

## 🎯 Más Pruebas para Hacer

```
# Prueba 2: Playlist generada
Genera una playlist para hacer ejercicio

# Prueba 3: Función divertida
Roastea a Justin Bieber nivel medium

# Prueba 4: Análisis
Compara Bad Bunny vs Drake

# Prueba 5: Juego
Crea un juego de trivia musical
```

## 🐛 Troubleshooting

### ❌ "No se encontró la herramienta"

**Problema:** Cursor no reconoce el MCP server

**Soluciones:**
1. Verifica que cerraste Cursor **completamente** (Cmd+Q en Mac)
2. Verifica que la ruta en el config es ABSOLUTA
3. Verifica que el JSON no tiene errores de sintaxis

**Verificar:**
```bash
# ¿El archivo existe?
ls ~/.cursor/mcp_config.json

# ¿El path es correcto?
ls /tu-ruta/mcp-itunes-music-helper/build/index.js

# ¿El JSON es válido?
cat ~/.cursor/mcp_config.json | python3 -m json.tool
```

### ❌ "Cannot find module"

**Problema:** La ruta está incorrecta

**Solución:**
```bash
# Obtén la ruta correcta
cd mcp-itunes-music-helper
pwd

# Verifica que build/ existe
ls build/index.js

# Si no existe, compila de nuevo
npm run build
```

### ❌ "Error ejecutando la herramienta"

**Problema:** Error en el código o en la API

**Solución:**
```bash
# Prueba ejecutar manualmente
node /tu-ruta/mcp-itunes-music-helper/build/index.js

# Deberías ver:
# iTunes Music Helper MCP Server running on stdio

# Si ves errores, reinstala
npm install
npm run build
```

### ❌ No pasa nada al escribir en Cursor

**Problema:** Cursor no está usando MCP

**Solución:**
1. Asegúrate de estar usando Claude en Cursor (no otro modelo)
2. Verifica que tienes la última versión de Cursor
3. Intenta con un prompt más explícito: "Usa la herramienta search_songs para buscar Coldplay"

## 📊 Checklist Final

Antes de reportar un problema, verifica:

- [ ] Node.js 18+ instalado
- [ ] Proyecto clonado en una carpeta
- [ ] `npm install` ejecutado sin errores
- [ ] `npm run build` ejecutado sin errores
- [ ] Carpeta `build/` existe y tiene archivos
- [ ] Ruta obtenida con `pwd` es ABSOLUTA
- [ ] Archivo `~/.cursor/mcp_config.json` creado
- [ ] Ruta en el config termina con `/build/index.js`
- [ ] JSON es válido (sin errores de sintaxis)
- [ ] Cursor cerrado COMPLETAMENTE
- [ ] Cursor reiniciado
- [ ] Probado con prompt: "Busca canciones de Coldplay"

## 🎉 ¡Éxito!

Si llegaste hasta aquí y todo funciona:

1. **Explora las 20 funciones** → [PROMPT_EXAMPLES.md](PROMPT_EXAMPLES.md)
2. **Aprende a modificar** → [exercises/01-add-new-mood.md](exercises/01-add-new-mood.md)
3. **Diviértete** creando playlists, roasts y jugando trivia

## 📚 Recursos Adicionales

- [README.md](README.md) - Documentación completa
- [PROMPT_EXAMPLES.md](PROMPT_EXAMPLES.md) - 100+ ejemplos
- [CONFIG_EXAMPLES.md](CONFIG_EXAMPLES.md) - Configs para todos los OS
- [docs/SETUP.md](docs/SETUP.md) - Setup detallado

## 🆘 ¿Necesitas Ayuda?

1. Lee el troubleshooting completo: [docs/SETUP.md](docs/SETUP.md)
2. Busca en los issues de GitHub
3. Abre un nuevo issue con:
   - Tu sistema operativo
   - Versión de Node.js (`node --version`)
   - Contenido de tu `mcp_config.json`
   - El error exacto que ves

---

**¡Disfruta de tu nuevo MCP Server! 🎵🚀**

Si tienes sugerencias para mejorar esta guía, abre un issue o PR en GitHub.
