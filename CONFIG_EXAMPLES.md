# 📝 Ejemplos de Configuración

Ejemplos de configuración para diferentes sistemas operativos y casos de uso.

## macOS

### Cursor
```json
{
  "mcpServers": {
    "itunes-music-helper": {
      "command": "node",
      "args": ["/Users/tunombre/projects/mcp-itunes-music-helper/build/index.js"]
    }
  }
}
```

**Ubicación del archivo:** `~/.cursor/mcp_config.json`

### Claude Desktop
```json
{
  "mcpServers": {
    "itunes-music-helper": {
      "command": "node",
      "args": ["/Users/tunombre/projects/mcp-itunes-music-helper/build/index.js"]
    }
  }
}
```

**Ubicación del archivo:** `~/Library/Application Support/Claude/claude_desktop_config.json`

---

## Windows

### Cursor
```json
{
  "mcpServers": {
    "itunes-music-helper": {
      "command": "node",
      "args": ["C:\\Users\\TuNombre\\projects\\mcp-itunes-music-helper\\build\\index.js"]
    }
  }
}
```

**Ubicación del archivo:** `C:\Users\TuNombre\.cursor\mcp_config.json`

**Nota:** En Windows usa dobles barras invertidas `\\` en las rutas.

### Claude Desktop
```json
{
  "mcpServers": {
    "itunes-music-helper": {
      "command": "node",
      "args": ["C:\\Users\\TuNombre\\projects\\mcp-itunes-music-helper\\build\\index.js"]
    }
  }
}
```

**Ubicación del archivo:** `C:\Users\TuNombre\AppData\Roaming\Claude\claude_desktop_config.json`

---

## Linux

### Cursor
```json
{
  "mcpServers": {
    "itunes-music-helper": {
      "command": "node",
      "args": ["/home/tunombre/projects/mcp-itunes-music-helper/build/index.js"]
    }
  }
}
```

**Ubicación del archivo:** `~/.cursor/mcp_config.json`

### Claude Desktop
```json
{
  "mcpServers": {
    "itunes-music-helper": {
      "command": "node",
      "args": ["/home/tunombre/projects/mcp-itunes-music-helper/build/index.js"]
    }
  }
}
```

**Ubicación del archivo:** `~/.config/Claude/claude_desktop_config.json`

---

## Con Múltiples MCP Servers

Si ya tienes otros MCP servers configurados:

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "/path/to/allowed/files"]
    },
    "itunes-music-helper": {
      "command": "node",
      "args": ["/ruta/completa/mcp-itunes-music-helper/build/index.js"]
    },
    "otro-servidor": {
      "command": "node",
      "args": ["/ruta/a/otro/servidor/index.js"]
    }
  }
}
```

---

## Configuración con Variables de Entorno

Si usas nvm o múltiples versiones de Node:

### macOS/Linux
```json
{
  "mcpServers": {
    "itunes-music-helper": {
      "command": "/Users/tunombre/.nvm/versions/node/v20.0.0/bin/node",
      "args": ["/Users/tunombre/projects/mcp-itunes-music-helper/build/index.js"]
    }
  }
}
```

Para encontrar tu ruta de Node:
```bash
which node
```

---

## Configuración para Desarrollo

Si estás modificando el código y recompilando frecuentemente:

```json
{
  "mcpServers": {
    "itunes-music-helper-dev": {
      "command": "node",
      "args": ["/ruta/absoluta/mcp-itunes-music-helper/build/index.js"],
      "env": {
        "NODE_ENV": "development"
      }
    }
  }
}
```

**Nota:** Después de cada cambio, debes:
1. Ejecutar `npm run build`
2. Reiniciar Cursor/Claude Desktop

---

## Verificar la Configuración

### 1. Verificar que el archivo existe
```bash
# macOS/Linux
cat ~/.cursor/mcp_config.json

# Verificar que es JSON válido
python3 -m json.tool ~/.cursor/mcp_config.json
```

### 2. Verificar que el path es correcto
```bash
# Reemplaza con tu ruta
node /tu/ruta/mcp-itunes-music-helper/build/index.js
```

Deberías ver: `iTunes Music Helper MCP Server running on stdio`

### 3. Verificar permisos (macOS/Linux)
```bash
ls -la /tu/ruta/mcp-itunes-music-helper/build/index.js
```

Si no tiene permisos de ejecución:
```bash
chmod +x /tu/ruta/mcp-itunes-music-helper/build/index.js
```

---

## Errores Comunes

### ❌ "Cannot find module"
**Problema:** La ruta es incorrecta o relativa

**Solución:** Usa ruta ABSOLUTA
```bash
# Obtener ruta absoluta
cd mcp-itunes-music-helper
pwd
# Usa esa ruta + /build/index.js
```

### ❌ JSON parse error
**Problema:** Error de sintaxis en el JSON

**Solución:** Verifica:
- Todas las llaves `{}` están balanceadas
- Todas las comillas `"` están en pares
- NO hay coma después del último elemento
- Usa un validador: https://jsonlint.com/

### ❌ "command not found: node"
**Problema:** Node.js no está en el PATH

**Solución:** Usa la ruta completa a node
```bash
# Encuentra tu node
which node
# Ejemplo: /usr/local/bin/node
```

Luego usa esa ruta:
```json
{
  "mcpServers": {
    "itunes-music-helper": {
      "command": "/usr/local/bin/node",
      "args": ["/ruta/a/build/index.js"]
    }
  }
}
```

---

## Template en Blanco

Copia esto y reemplaza `TU_RUTA_AQUI`:

```json
{
  "mcpServers": {
    "itunes-music-helper": {
      "command": "node",
      "args": ["TU_RUTA_AQUI/build/index.js"]
    }
  }
}
```

**Para obtener TU_RUTA_AQUI:**
```bash
cd mcp-itunes-music-helper
pwd
```

---

## 🆘 ¿Todavía no funciona?

Lee la guía completa de troubleshooting en [docs/SETUP.md](docs/SETUP.md)
