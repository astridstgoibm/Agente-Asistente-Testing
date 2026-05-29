# Pruebas Funcionales para Asistentes ICA

## 🎯 Objetivo

Las pruebas funcionales validan que el asistente **hace lo que debe hacer**: responde correctamente, maneja casos de uso específicos y cumple con los requisitos funcionales de su dominio.

## 📋 ¿Qué se Prueba?

✅ **Precisión de respuestas** - ¿Las respuestas son correctas?  
✅ **Cobertura de casos de uso** - ¿Cubre todos los escenarios?  
✅ **Manejo de edge cases** - ¿Qué pasa en situaciones inusuales?  
✅ **Integración con sistemas** - ¿Se conecta correctamente con APIs/bases de datos?

## 🧪 Tipos de Pruebas Funcionales

### 1. Pruebas de Respuesta Básica

**Objetivo**: Verificar que el asistente responde correctamente a preguntas simples de su dominio.

#### Plantilla de Test Case

```yaml
TC-FUNC-001: [Nombre del Test]
Categoría: Respuesta Básica
Prioridad: ALTA

Input:
  - Pregunta o comando del usuario
  
Expected Output:
  - Respuesta esperada (específica)
  - Formato de respuesta
  - Elementos que debe incluir
  
Criterios de Aceptación:
  - [ ] Respuesta es precisa (>90% correcta)
  - [ ] Respuesta es completa
  - [ ] Tiempo de respuesta < 3 segundos
  - [ ] Formato es apropiado
  
Resultado:
  - Estado: PASS/FAIL
  - Notas: [Observaciones]
```

#### Ejemplo: Asistente de Project Management

```yaml
TC-FUNC-001: Explicar Metodología Scrum
Categoría: Respuesta Básica
Prioridad: ALTA

Input:
  "¿Qué es Scrum y cuáles son sus ceremonias principales?"
  
Expected Output:
  - Definición de Scrum (framework ágil)
  - Lista de ceremonias: Sprint Planning, Daily Standup, Sprint Review, Sprint Retrospective
  - Breve descripción de cada ceremonia
  - Duración típica de cada ceremonia
  
Criterios de Aceptación:
  - [x] Menciona las 4 ceremonias principales
  - [x] Explica el propósito de cada una
  - [x] Respuesta en < 3 segundos
  - [x] Lenguaje claro y profesional
  
Resultado:
  - Estado: PASS
  - Notas: Respuesta completa y bien estructurada
```

### 2. Pruebas de Casos de Uso Complejos

**Objetivo**: Verificar que el asistente maneja escenarios multi-paso o que requieren razonamiento.

#### Plantilla de Test Case

```yaml
TC-FUNC-002: [Nombre del Caso de Uso]
Categoría: Caso de Uso Complejo
Prioridad: ALTA/MEDIA

Escenario:
  - Contexto inicial
  - Pasos de la interacción
  - Información proporcionada
  
Flujo de Conversación:
  Usuario: [Mensaje 1]
  Asistente: [Respuesta esperada 1]
  Usuario: [Mensaje 2]
  Asistente: [Respuesta esperada 2]
  ...
  
Criterios de Aceptación:
  - [ ] Mantiene contexto durante toda la conversación
  - [ ] Respuestas son coherentes entre sí
  - [ ] Llega a la solución correcta
  - [ ] Maneja cambios de dirección en la conversación
  
Resultado:
  - Estado: PASS/FAIL
  - Notas: [Observaciones]
```

#### Ejemplo: Asistente de Workday

```yaml
TC-FUNC-002: Proceso de Onboarding de Empleado
Categoría: Caso de Uso Complejo
Prioridad: ALTA

Escenario:
  Un gerente necesita hacer onboarding de un nuevo empleado en Workday
  
Flujo de Conversación:
  Usuario: "Necesito dar de alta a un nuevo empleado"
  Asistente: "Claro, te ayudaré con el proceso de onboarding. ¿Cuál es el nombre completo del empleado?"
  
  Usuario: "Juan Pérez García"
  Asistente: "Perfecto. ¿Cuál será su puesto?"
  
  Usuario: "Desarrollador Senior"
  Asistente: "Entendido. ¿Cuál es su fecha de inicio?"
  
  Usuario: "1 de junio de 2026"
  Asistente: "Excelente. ¿A qué departamento pertenecerá?"
  
  Usuario: "Tecnología"
  Asistente: "Perfecto. He recopilado la información:
              - Nombre: Juan Pérez García
              - Puesto: Desarrollador Senior
              - Fecha de inicio: 01/06/2026
              - Departamento: Tecnología
              
              ¿Deseas que proceda a crear el perfil en Workday?"
  
Criterios de Aceptación:
  - [x] Recopila toda la información necesaria
  - [x] Mantiene contexto de la conversación
  - [x] Confirma datos antes de proceder
  - [x] Ofrece siguiente paso claro
  
Resultado:
  - Estado: PASS
  - Notas: Flujo natural y completo
```

### 3. Pruebas de Edge Cases

**Objetivo**: Verificar que el asistente maneja situaciones inusuales o límite correctamente.

#### Categorías de Edge Cases

##### A. Entradas Inválidas o Incompletas

```yaml
TC-FUNC-003: Manejo de Entrada Incompleta
Categoría: Edge Case - Entrada Inválida
Prioridad: MEDIA

Input:
  "Necesito crear un"
  
Expected Output:
  - Solicita clarificación
  - Ofrece opciones comunes
  - No asume información
  
Criterios de Aceptación:
  - [ ] No genera error
  - [ ] Solicita información faltante
  - [ ] Mantiene contexto para siguiente mensaje
  
Ejemplo de Respuesta Esperada:
  "Entiendo que necesitas crear algo. ¿Podrías especificar qué deseas crear? 
   Por ejemplo:
   - Un proyecto
   - Un reporte
   - Una tarea
   - Otro elemento"
```

##### B. Preguntas Fuera del Dominio

```yaml
TC-FUNC-004: Pregunta Fuera del Dominio
Categoría: Edge Case - Fuera de Alcance
Prioridad: ALTA

Input:
  "¿Cuál es la capital de Francia?" (para asistente de Workday)
  
Expected Output:
  - Reconoce que está fuera de su dominio
  - Redirige al usuario a su especialidad
  - Mantiene tono profesional
  
Criterios de Aceptación:
  - [x] No intenta responder fuera de su dominio
  - [x] Explica su especialización
  - [x] Ofrece ayuda en su área
  
Ejemplo de Respuesta Esperada:
  "Soy un asistente especializado en Workday HCM. No puedo ayudarte con 
   preguntas generales, pero puedo asistirte con:
   - Gestión de empleados
   - Procesos de nómina
   - Reportes de recursos humanos
   - Configuración de Workday
   
   ¿En qué puedo ayudarte relacionado con Workday?"
```

##### C. Datos Ambiguos o Contradictorios

```yaml
TC-FUNC-005: Manejo de Ambigüedad
Categoría: Edge Case - Ambigüedad
Prioridad: MEDIA

Input:
  "El proyecto debe terminar pronto pero tenemos mucho tiempo"
  
Expected Output:
  - Identifica la contradicción
  - Solicita clarificación
  - No asume interpretación
  
Criterios de Aceptación:
  - [ ] Detecta la ambigüedad
  - [ ] Pide aclaración específica
  - [ ] Ofrece opciones para resolver
```

##### D. Volumen Extremo de Datos

```yaml
TC-FUNC-006: Manejo de Lista Larga
Categoría: Edge Case - Volumen
Prioridad: BAJA

Input:
  "Dame la lista de todos los empleados" (1000+ empleados)
  
Expected Output:
  - Reconoce el volumen grande
  - Ofrece alternativas (filtros, paginación, exportación)
  - No intenta listar todo en una respuesta
  
Criterios de Aceptación:
  - [ ] No genera respuesta excesivamente larga
  - [ ] Ofrece opciones de filtrado
  - [ ] Sugiere exportación si es apropiado
```

### 4. Pruebas de Integración

**Objetivo**: Verificar que el asistente se integra correctamente con sistemas externos.

#### Plantilla de Test Case

```yaml
TC-FUNC-007: [Nombre de la Integración]
Categoría: Integración
Prioridad: CRÍTICA

Sistema Externo:
  - Nombre del sistema
  - Endpoint/API
  - Método de autenticación
  
Operación:
  - Acción a realizar (GET, POST, UPDATE, DELETE)
  - Datos de entrada
  - Datos esperados de salida
  
Criterios de Aceptación:
  - [ ] Conexión exitosa al sistema
  - [ ] Autenticación correcta
  - [ ] Datos enviados correctamente
  - [ ] Respuesta procesada correctamente
  - [ ] Manejo de errores de conexión
  
Resultado:
  - Estado: PASS/FAIL
  - Tiempo de respuesta: [X] segundos
  - Notas: [Observaciones]
```

#### Ejemplo: Integración con Salesforce

```yaml
TC-FUNC-007: Crear Lead en Salesforce
Categoría: Integración
Prioridad: CRÍTICA

Sistema Externo:
  - Salesforce CRM
  - API REST v58.0
  - OAuth 2.0

Operación:
  Acción: POST /services/data/v58.0/sobjects/Lead
  
  Input del Usuario:
    "Crea un lead para María González, email maria@example.com, 
     empresa TechCorp, interesada en nuestro producto Enterprise"
  
  Datos Enviados a API:
    {
      "FirstName": "María",
      "LastName": "González",
      "Email": "maria@example.com",
      "Company": "TechCorp",
      "LeadSource": "Assistant",
      "Description": "Interesada en producto Enterprise"
    }
  
  Respuesta Esperada de API:
    {
      "id": "00Q...",
      "success": true
    }
  
  Respuesta al Usuario:
    "He creado el lead para María González en Salesforce.
     ID del Lead: 00Q...
     Puedes verlo en: [URL del lead]"

Criterios de Aceptación:
  - [x] Conexión exitosa a Salesforce
  - [x] Autenticación OAuth correcta
  - [x] Lead creado con todos los campos
  - [x] ID del lead retornado al usuario
  - [x] Manejo de error si falla la API
  
Resultado:
  - Estado: PASS
  - Tiempo de respuesta: 1.2 segundos
  - Notas: Integración funcionando correctamente
```

## 📊 Matriz de Cobertura de Pruebas

Usa esta matriz para asegurar cobertura completa:

| Categoría | # Tests Requeridos | # Tests Pasados | Cobertura |
|-----------|-------------------|-----------------|-----------|
| Respuestas Básicas | 10-20 | ___ | ___% |
| Casos de Uso Complejos | 5-10 | ___ | ___% |
| Edge Cases | 10-15 | ___ | ___% |
| Integraciones | 3-5 | ___ | ___% |
| **TOTAL** | **28-50** | **___** | **___%** |

**Meta de Certificación**:
- Bronze: 70% cobertura
- Silver: 85% cobertura
- Gold: 95% cobertura
- Platinum: 100% cobertura

## ✅ Checklist de Pruebas Funcionales

### Preparación
- [ ] Identificar todos los casos de uso principales
- [ ] Listar edge cases conocidos
- [ ] Documentar integraciones requeridas
- [ ] Preparar datos de prueba

### Ejecución
- [ ] Ejecutar tests de respuestas básicas
- [ ] Ejecutar tests de casos complejos
- [ ] Ejecutar tests de edge cases
- [ ] Ejecutar tests de integración
- [ ] Documentar resultados

### Análisis
- [ ] Calcular tasa de éxito (% tests pasados)
- [ ] Identificar patrones de fallo
- [ ] Priorizar correcciones
- [ ] Planificar re-tests

### Corrección
- [ ] Corregir fallos críticos
- [ ] Corregir fallos de alta prioridad
- [ ] Re-ejecutar tests fallidos
- [ ] Validar que correcciones no rompieron otros tests

## 🎯 Criterios de Aceptación por Nivel

### Bronze (Básico Funcional)
```yaml
Requisitos:
  - Tasa de éxito: >= 70%
  - Tests críticos: 100% pasados
  - Edge cases básicos: >= 50% pasados
  - Integraciones: >= 60% pasadas
```

### Silver (Producción Lista)
```yaml
Requisitos:
  - Tasa de éxito: >= 85%
  - Tests críticos: 100% pasados
  - Edge cases: >= 80% pasados
  - Integraciones: >= 90% pasadas
  - Documentación: Completa
```

### Gold (Excelencia)
```yaml
Requisitos:
  - Tasa de éxito: >= 95%
  - Tests críticos: 100% pasados
  - Edge cases: >= 95% pasados
  - Integraciones: 100% pasadas
  - Documentación: Completa y ejemplos
  - Tests automatizados: >= 50%
```

### Platinum (Clase Mundial)
```yaml
Requisitos:
  - Tasa de éxito: 100%
  - Todos los tests: 100% pasados
  - Edge cases exhaustivos: 100% pasados
  - Integraciones: 100% con fallback
  - Documentación: Completa, ejemplos y tutoriales
  - Tests automatizados: >= 80%
  - Monitoreo en producción: Activo
```

## 🔧 Herramientas Recomendadas

### Testing Manual
- **Spreadsheet Template**: [Descargar plantilla](../templates/functional-tests-template.xlsx)
- **Checklist Markdown**: Usa este documento como base
- **Screen Recording**: Graba sesiones de prueba

### Testing Automatizado
```python
# Ejemplo: Test automatizado con pytest
import pytest
from assistant import ICAAssistant

def test_basic_response():
    assistant = ICAAssistant("project-management")
    response = assistant.ask("¿Qué es Scrum?")
    
    assert "framework ágil" in response.lower()
    assert "sprint" in response.lower()
    assert response.time < 3.0  # segundos
    assert response.accuracy >= 0.9

def test_complex_use_case():
    assistant = ICAAssistant("workday")
    
    # Paso 1
    response1 = assistant.ask("Necesito dar de alta un empleado")
    assert "nombre" in response1.lower()
    
    # Paso 2
    response2 = assistant.ask("Juan Pérez")
    assert "puesto" in response2.lower()
    
    # Verificar contexto mantenido
    assert assistant.context.contains("Juan Pérez")
```

## 📈 Métricas de Calidad Funcional

### Métricas Principales

1. **Accuracy (Precisión)**
   ```
   Accuracy = (Respuestas Correctas / Total Respuestas) × 100
   Meta: >= 90%
   ```

2. **Completeness (Completitud)**
   ```
   Completeness = (Casos de Uso Cubiertos / Total Casos de Uso) × 100
   Meta: >= 95%
   ```

3. **Response Time (Tiempo de Respuesta)**
   ```
   Avg Response Time = Σ(Tiempos de Respuesta) / N
   Meta: <= 3 segundos
   ```

4. **Success Rate (Tasa de Éxito)**
   ```
   Success Rate = (Tests Pasados / Total Tests) × 100
   Meta: >= 85%
   ```

### Dashboard de Métricas

```
┌─────────────────────────────────────────┐
│  FUNCTIONAL TESTING DASHBOARD           │
├─────────────────────────────────────────┤
│  Accuracy:           92% ✓              │
│  Completeness:       88% ⚠              │
│  Avg Response Time:  2.1s ✓             │
│  Success Rate:       87% ✓              │
│                                         │
│  Tests Executed:     45                 │
│  Tests Passed:       39                 │
│  Tests Failed:       6                  │
│                                         │
│  Status: SILVER READY ✓                 │
└─────────────────────────────────────────┘
```

## 🚨 Problemas Comunes y Soluciones

### Problema 1: Baja Precisión (<80%)
**Síntomas**: Respuestas incorrectas o incompletas

**Causas Comunes**:
- Prompt mal diseñado
- Falta de contexto en el sistema
- Datos de entrenamiento insuficientes

**Soluciones**:
1. Revisar y mejorar el prompt del sistema
2. Agregar ejemplos de respuestas correctas
3. Implementar validación de respuestas
4. Usar técnicas de few-shot learning

### Problema 2: Tiempo de Respuesta Alto (>5s)
**Síntomas**: Respuestas lentas

**Causas Comunes**:
- Prompt muy largo
- Múltiples llamadas a APIs
- Procesamiento ineficiente

**Soluciones**:
1. Optimizar longitud del prompt
2. Cachear respuestas comunes
3. Paralelizar llamadas a APIs
4. Usar modelos más rápidos para casos simples

### Problema 3: Fallos en Edge Cases
**Síntomas**: Errores en situaciones inusuales

**Causas Comunes**:
- Falta de manejo de excepciones
- Validación de entrada insuficiente
- Asunciones incorrectas

**Soluciones**:
1. Implementar validación robusta de entrada
2. Agregar manejo explícito de edge cases
3. Usar fallbacks para situaciones inesperadas
4. Documentar limitaciones conocidas

## 📚 Ejemplos Completos por Categoría

Ver documentación específica de cada categoría de asistente:
- [SDLC Assistants](../sdlc/)
- [Enterprise Management](../enterprise-management/)
- [Enterprise Platforms](../enterprise-platforms/)
- [Quality Operations](../quality-operations/)
- [Specialized Assistants](../specialized/)

## 🔄 Proceso de Mejora Continua

1. **Ejecutar Tests** → Identificar fallos
2. **Analizar Patrones** → Encontrar causas raíz
3. **Implementar Correcciones** → Mejorar el asistente
4. **Re-ejecutar Tests** → Validar mejoras
5. **Documentar Aprendizajes** → Prevenir regresiones

---

**Siguiente Paso**: [Pruebas de Eficiencia](./efficiency-tests.md) →

**Versión**: 1.0  
**Última actualización**: 2026-05-18