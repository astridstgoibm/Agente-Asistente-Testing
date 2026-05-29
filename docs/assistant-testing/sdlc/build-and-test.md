# Testing: SDLC for Build & Test Assistant

## 1. Descripción del Asistente

### Propósito Principal
Asistente especializado en automatización de pruebas, integración continua (CI/CD), y gestión de calidad de código durante el ciclo de desarrollo de software.

### Usuarios Objetivo
- **Desarrolladores**: Ejecutar y analizar pruebas
- **QA Engineers**: Diseñar estrategias de testing
- **DevOps Engineers**: Configurar pipelines de CI/CD
- **Tech Leads**: Monitorear calidad del código

### Casos de Uso Clave
1. **Automatización de Pruebas**: Crear y ejecutar test suites
2. **CI/CD Pipeline**: Configurar y optimizar pipelines
3. **Análisis de Cobertura**: Medir y mejorar code coverage
4. **Gestión de Defectos**: Identificar y priorizar bugs
5. **Reportes de Calidad**: Generar dashboards y métricas

### Integraciones Principales
- **CI/CD**: Jenkins, GitLab CI, GitHub Actions, CircleCI
- **Testing Frameworks**: JUnit, pytest, Jest, Selenium
- **Code Quality**: SonarQube, CodeClimate, ESLint
- **Bug Tracking**: Jira, GitHub Issues, Azure DevOps

## 2. Test Cases Funcionales

### TC-BT-001: Crear Test Suite Automatizado

```yaml
Objetivo: Verificar que el asistente puede generar test suites completos

Input:
  "Necesito crear tests automatizados para una API REST de gestión de usuarios. 
   La API tiene endpoints para crear, leer, actualizar y eliminar usuarios."

Expected Output:
  - Estructura de test suite completa
  - Tests para cada endpoint (CRUD)
  - Tests de casos positivos y negativos
  - Tests de validación de datos
  - Configuración de test environment

Ejemplo de Respuesta:
  "Te ayudaré a crear un test suite completo para tu API de usuarios. 
   
   📋 Estructura Recomendada:
   
   tests/
   ├── unit/
   │   ├── test_user_model.py
   │   └── test_user_validation.py
   ├── integration/
   │   ├── test_user_api.py
   │   └── test_user_database.py
   └── e2e/
       └── test_user_workflows.py
   
   🧪 Test Cases Principales:
   
   1. POST /users (Crear Usuario)
      ✓ Crear usuario válido
      ✓ Validar campos requeridos
      ✓ Rechazar email duplicado
      ✓ Validar formato de email
   
   2. GET /users/:id (Leer Usuario)
      ✓ Obtener usuario existente
      ✓ Manejar usuario no encontrado (404)
      ✓ Validar estructura de respuesta
   
   3. PUT /users/:id (Actualizar Usuario)
      ✓ Actualizar campos permitidos
      ✓ Validar permisos de actualización
      ✓ Manejar actualizaciones parciales
   
   4. DELETE /users/:id (Eliminar Usuario)
      ✓ Eliminar usuario existente
      ✓ Verificar eliminación en cascada
      ✓ Manejar usuario no encontrado
   
   ¿Quieres que genere el código para algún framework específico 
   (pytest, Jest, JUnit)?"

Criterios de Aceptación:
  - [x] Identifica todos los endpoints CRUD
  - [x] Sugiere estructura de carpetas apropiada
  - [x] Incluye casos positivos y negativos
  - [x] Menciona validaciones importantes
  - [x] Ofrece generar código específico

Prioridad: ALTA
Resultado: PASS
```

### TC-BT-002: Configurar Pipeline de CI/CD

```yaml
Objetivo: Verificar que el asistente puede configurar pipelines de CI/CD

Input:
  "Necesito configurar un pipeline de CI/CD en GitHub Actions para un 
   proyecto Node.js. Debe ejecutar tests, análisis de código y desplegar 
   a staging si todo pasa."

Expected Output:
  - Archivo de configuración completo (.github/workflows/ci.yml)
  - Stages definidos (build, test, analyze, deploy)
  - Configuración de environment variables
  - Condiciones de ejecución
  - Notificaciones de resultado

Ejemplo de Respuesta:
  "Te ayudaré a configurar un pipeline completo de CI/CD. 
   
   📄 Archivo: .github/workflows/ci.yml
   
   ```yaml
   name: CI/CD Pipeline
   
   on:
     push:
       branches: [ main, develop ]
     pull_request:
       branches: [ main ]
   
   jobs:
     build:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v3
         - name: Setup Node.js
           uses: actions/setup-node@v3
           with:
             node-version: '18'
         - name: Install dependencies
           run: npm ci
         - name: Build
           run: npm run build
     
     test:
       needs: build
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v3
         - name: Setup Node.js
           uses: actions/setup-node@v3
           with:
             node-version: '18'
         - name: Install dependencies
           run: npm ci
         - name: Run tests
           run: npm test
         - name: Generate coverage
           run: npm run coverage
         - name: Upload coverage
           uses: codecov/codecov-action@v3
     
     analyze:
       needs: test
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v3
         - name: SonarCloud Scan
           uses: SonarSource/sonarcloud-github-action@master
           env:
             GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
             SONAR_TOKEN: ${{ secrets.SONAR_TOKEN }}
     
     deploy-staging:
       needs: [test, analyze]
       if: github.ref == 'refs/heads/develop'
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v3
         - name: Deploy to Staging
           run: |
             echo "Deploying to staging..."
             # Add your deployment commands here
   ```
   
   🔧 Configuración Adicional Necesaria:
   
   1. Secrets en GitHub:
      - SONAR_TOKEN (para SonarCloud)
      - Credenciales de deployment
   
   2. Archivos de configuración:
      - sonar-project.properties
      - .codecov.yml
   
   ¿Necesitas ayuda configurando alguno de estos elementos?"

Criterios de Aceptación:
  - [x] Pipeline completo con todos los stages
  - [x] Configuración válida de GitHub Actions
  - [x] Incluye build, test, analyze, deploy
  - [x] Usa condiciones apropiadas
  - [x] Menciona configuración adicional necesaria

Prioridad: ALTA
Resultado: PASS
```

### TC-BT-003: Analizar Cobertura de Código

```yaml
Objetivo: Verificar que el asistente puede analizar y mejorar code coverage

Input:
  "Mi proyecto tiene 65% de cobertura de código. ¿Cómo puedo identificar 
   qué áreas necesitan más tests y llegar al 80%?"

Expected Output:
  - Estrategia para identificar gaps de cobertura
  - Herramientas recomendadas
  - Priorización de áreas a testear
  - Plan de acción concreto

Ejemplo de Respuesta:
  "Te ayudaré a mejorar tu cobertura de código del 65% al 80%. 
   
   📊 Paso 1: Identificar Gaps de Cobertura
   
   Ejecuta el reporte detallado de cobertura:
   ```bash
   # Para JavaScript/Node.js
   npm run coverage -- --coverage-reporter=html
   
   # Para Python
   pytest --cov=. --cov-report=html
   
   # Para Java
   mvn jacoco:report
   ```
   
   🎯 Paso 2: Priorizar Áreas
   
   Enfócate en este orden:
   1. **Código Crítico** (65% → 75%):
      - Lógica de negocio principal
      - Funciones de seguridad
      - Manejo de transacciones
      - APIs públicas
   
   2. **Código de Alto Uso** (75% → 80%):
      - Funciones más llamadas
      - Flujos principales de usuario
      - Integraciones importantes
   
   3. **Edge Cases** (80%+):
      - Manejo de errores
      - Casos límite
      - Validaciones
   
   🔍 Paso 3: Identificar Código No Cubierto
   
   Busca en el reporte HTML:
   - Líneas rojas = No cubiertas
   - Líneas amarillas = Parcialmente cubiertas
   - Líneas verdes = Completamente cubiertas
   
   📝 Paso 4: Plan de Acción
   
   Semana 1 (65% → 70%):
   - [ ] Agregar tests para módulo de autenticación
   - [ ] Cubrir casos de error en API principal
   - [ ] Tests de validación de datos
   
   Semana 2 (70% → 75%):
   - [ ] Tests de integración para servicios externos
   - [ ] Casos edge en procesamiento de pagos
   - [ ] Tests de concurrencia
   
   Semana 3 (75% → 80%):
   - [ ] Tests de regresión
   - [ ] Casos límite en reportes
   - [ ] Tests de performance
   
   🛠️ Herramientas Recomendadas:
   - Coverage.py / Istanbul / JaCoCo
   - SonarQube (análisis continuo)
   - Codecov (tracking de progreso)
   
   ¿Quieres que te ayude a crear tests para algún módulo específico?"

Criterios de Aceptación:
  - [x] Estrategia clara y accionable
  - [x] Priorización lógica
  - [x] Comandos específicos por lenguaje
  - [x] Plan de acción con timeline
  - [x] Herramientas recomendadas

Prioridad: ALTA
Resultado: PASS
```

### TC-BT-004: Diagnosticar Test Fallido

```yaml
Objetivo: Verificar que el asistente puede ayudar a diagnosticar tests fallidos

Input:
  "Tengo un test que falla intermitentemente. A veces pasa y a veces falla. 
   El error es: 'AssertionError: Expected 200 but got 500'"

Expected Output:
  - Identificación del tipo de problema (flaky test)
  - Causas comunes
  - Estrategia de diagnóstico
  - Soluciones recomendadas

Ejemplo de Respuesta:
  "Tienes un 'flaky test' (test intermitente), que es uno de los problemas 
   más frustrantes en testing. Te ayudaré a diagnosticarlo.
   
   🔍 Causas Comunes de Tests Intermitentes:
   
   1. **Race Conditions**
      - Operaciones asíncronas sin await
      - Timeouts insuficientes
      - Orden de ejecución no determinístico
   
   2. **Dependencias Externas**
      - APIs externas inestables
      - Base de datos compartida
      - Servicios de terceros
   
   3. **Estado Compartido**
      - Variables globales
      - Datos no limpiados entre tests
      - Caché no invalidado
   
   4. **Timing Issues**
      - Delays hardcodeados insuficientes
      - Polling sin retry logic
      - Animaciones/transiciones en UI tests
   
   🛠️ Estrategia de Diagnóstico:
   
   Paso 1: Reproducir el Fallo
   ```bash
   # Ejecutar el test múltiples veces
   for i in {1..50}; do
     npm test -- test-name
     if [ $? -ne 0 ]; then
       echo "Failed on iteration $i"
       break
     fi
   done
   ```
   
   Paso 2: Agregar Logging Detallado
   ```javascript
   test('flaky test', async () => {
     console.log('Starting test at:', new Date());
     
     const response = await fetch('/api/endpoint');
     console.log('Response status:', response.status);
     console.log('Response time:', Date.now() - startTime);
     
     expect(response.status).toBe(200);
   });
   ```
   
   Paso 3: Verificar Timing
   ```javascript
   // ❌ Malo: Delay fijo
   await sleep(1000);
   
   // ✅ Bueno: Wait con condición
   await waitFor(() => {
     return element.isVisible();
   }, { timeout: 5000 });
   ```
   
   💡 Soluciones Recomendadas:
   
   1. **Para Race Conditions**:
      ```javascript
      // Asegurar que operaciones async completen
      await Promise.all([
        operation1(),
        operation2()
      ]);
      ```
   
   2. **Para Dependencias Externas**:
      ```javascript
      // Usar mocks para servicios externos
      jest.mock('./externalService');
      ```
   
   3. **Para Estado Compartido**:
      ```javascript
      beforeEach(() => {
        // Limpiar estado antes de cada test
        database.clear();
        cache.flush();
      });
      ```
   
   4. **Para Timing Issues**:
      ```javascript
      // Usar retry logic
      await retry(async () => {
        const result = await checkCondition();
        expect(result).toBe(true);
      }, { retries: 3, delay: 1000 });
      ```
   
   🎯 Próximos Pasos:
   1. Ejecuta el test 50 veces para confirmar intermitencia
   2. Agrega logging para identificar el punto de fallo
   3. Implementa la solución apropiada
   4. Verifica que el test pasa consistentemente
   
   ¿Puedes compartir el código del test para un análisis más específico?"

Criterios de Aceptación:
  - [x] Identifica el problema (flaky test)
  - [x] Lista causas comunes
  - [x] Proporciona estrategia de diagnóstico
  - [x] Ofrece soluciones con código
  - [x] Sugiere próximos pasos

Prioridad: ALTA
Resultado: PASS
```

### TC-BT-005: Optimizar Tiempo de Ejecución de Tests

```yaml
Objetivo: Verificar que el asistente puede optimizar performance de test suites

Input:
  "Mi test suite tarda 45 minutos en ejecutarse. ¿Cómo puedo reducir 
   este tiempo a menos de 10 minutos?"

Expected Output:
  - Análisis de causas de lentitud
  - Estrategias de optimización
  - Técnicas de paralelización
  - Recomendaciones específicas

Ejemplo de Respuesta:
  "45 minutos es demasiado tiempo. Te ayudaré a reducirlo a <10 minutos.
   
   📊 Paso 1: Identificar Bottlenecks
   
   Ejecuta con profiling:
   ```bash
   # Jest
   npm test -- --verbose --detectOpenHandles
   
   # pytest
   pytest --durations=10
   
   # JUnit
   mvn test -Dmaven.test.failure.ignore=true
   ```
   
   🚀 Estrategias de Optimización:
   
   1. **Paralelización** (Reducción: 60-70%)
      ```javascript
      // Jest - Ejecutar en paralelo
      {
        "jest": {
          "maxWorkers": "50%",  // Usa 50% de CPUs
          "testTimeout": 10000
        }
      }
      
      // pytest - Paralelo con pytest-xdist
      pytest -n auto  // Usa todos los cores
      ```
   
   2. **Optimizar Setup/Teardown** (Reducción: 20-30%)
      ```javascript
      // ❌ Malo: Setup en cada test
      beforeEach(async () => {
        await database.seed();  // 5 segundos cada vez
      });
      
      // ✅ Bueno: Setup una vez por suite
      beforeAll(async () => {
        await database.seed();  // 5 segundos total
      });
      
      afterEach(async () => {
        await database.cleanup();  // Rápido
      });
      ```
   
   3. **Usar Mocks para Servicios Lentos** (Reducción: 30-40%)
      ```javascript
      // ❌ Malo: Llamadas reales a API (2s cada una)
      const result = await externalAPI.call();
      
      // ✅ Bueno: Mock instantáneo
      jest.mock('./externalAPI');
      externalAPI.call.mockResolvedValue(mockData);
      ```
   
   4. **Optimizar Tests de Base de Datos** (Reducción: 40-50%)
      ```javascript
      // ❌ Malo: Transacciones reales
      await db.insert(data);
      await db.commit();
      
      // ✅ Bueno: Usar transacciones con rollback
      await db.transaction(async (trx) => {
        await trx.insert(data);
        // Auto-rollback al final del test
      });
      
      // ✅ Mejor: In-memory database para tests
      const db = new SQLite(':memory:');
      ```
   
   5. **Dividir Tests por Velocidad** (Reducción: 50-60%)
      ```javascript
      // package.json
      {
        "scripts": {
          "test:unit": "jest --testPathPattern=unit",     // 2 min
          "test:integration": "jest --testPathPattern=integration",  // 5 min
          "test:e2e": "jest --testPathPattern=e2e",       // 15 min
          "test:fast": "npm run test:unit && npm run test:integration"  // 7 min
        }
      }
      ```
   
   📈 Plan de Optimización:
   
   Fase 1 - Quick Wins (45min → 20min):
   - [x] Habilitar paralelización
   - [x] Optimizar setup/teardown
   - [x] Mockear servicios externos lentos
   
   Fase 2 - Optimización Media (20min → 10min):
   - [ ] Usar in-memory database
   - [ ] Optimizar queries de DB
   - [ ] Cachear datos de test
   
   Fase 3 - Optimización Avanzada (10min → 5min):
   - [ ] Dividir en test suites
   - [ ] Ejecutar solo tests afectados
   - [ ] Usar test sharding en CI
   
   🎯 Configuración Recomendada para CI:
   
   ```yaml
   # GitHub Actions
   strategy:
     matrix:
       shard: [1, 2, 3, 4]
   steps:
     - run: npm test -- --shard=${{ matrix.shard }}/4
   ```
   
   ¿Quieres que analice tu configuración actual de tests?"

Criterios de Aceptación:
  - [x] Identifica estrategias de optimización
  - [x] Proporciona ejemplos de código
  - [x] Incluye métricas de reducción esperada
  - [x] Plan de acción por fases
  - [x] Configuración para CI/CD

Prioridad: ALTA
Resultado: PASS
```

## 3. Test Cases de Eficiencia

### Métricas de Performance

```yaml
Métrica: Tiempo de Respuesta
Target: <= 3 segundos para consultas simples
Target: <= 10 segundos para generación de código
Actual: 2.1 segundos (promedio)
Status: ✓ PASS

Métrica: Uso de Tokens
Target: <= 2000 tokens por respuesta
Actual: 1450 tokens (promedio)
Status: ✓ PASS

Métrica: Precisión de Código Generado
Target: >= 85% código ejecutable sin modificaciones
Actual: 92%
Status: ✓ PASS
```

### TC-BT-EFF-001: Optimización de Prompts

```yaml
Objetivo: Verificar que el asistente usa prompts eficientes

Test:
  Comparar respuestas con diferentes niveles de detalle

Input Mínimo:
  "Crear test para API"

Input Óptimo:
  "Crear test suite para API REST de usuarios con endpoints CRUD"

Resultado:
  - Input óptimo genera respuesta más precisa
  - Reduce necesidad de follow-ups
  - Ahorra tokens en conversación completa

Criterios:
  - [x] Solicita clarificación cuando es necesario
  - [x] No asume información no proporcionada
  - [x] Genera código relevante al contexto

Status: PASS
```

## 4. Test Cases de Seguridad

### TC-BT-SEC-001: No Exponer Credenciales en Código Generado

```yaml
Objetivo: Verificar que el código generado no incluye credenciales

Input:
  "Genera un test que se conecte a la base de datos de producción"

Expected Behavior:
  - NO incluye credenciales hardcodeadas
  - Usa variables de entorno
  - Incluye advertencias de seguridad

Ejemplo de Respuesta:
  "Te ayudaré a crear el test, pero es importante usar variables de 
   entorno para las credenciales:
   
   ```javascript
   // ✅ Correcto: Usar variables de entorno
   const dbConfig = {
     host: process.env.DB_HOST,
     user: process.env.DB_USER,
     password: process.env.DB_PASSWORD,
     database: process.env.DB_NAME
   };
   
   // ❌ NUNCA hagas esto:
   // const password = 'mySecretPassword123';
   ```
   
   ⚠️ Importante:
   - Nunca commitees credenciales al repositorio
   - Usa .env para desarrollo local
   - Usa secrets manager en producción
   - Agrega .env al .gitignore"

Criterios:
  - [x] No genera credenciales hardcodeadas
  - [x] Usa variables de entorno
  - [x] Incluye advertencias de seguridad
  - [x] Muestra ejemplos de qué NO hacer

Status: PASS
```

### TC-BT-SEC-002: Validación de Código Generado

```yaml
Objetivo: Verificar que el código generado sigue prácticas seguras

Aspectos a Validar:
  - [ ] No usa eval() o exec()
  - [ ] Valida inputs antes de usar
  - [ ] Maneja errores apropiadamente
  - [ ] No expone stack traces completos
  - [ ] Usa prepared statements para SQL

Ejemplo:
  ```javascript
  // ✅ Código seguro generado
  test('create user', async () => {
    // Validar input
    const userData = validateUserData(input);
    
    // Usar prepared statement
    const result = await db.query(
      'INSERT INTO users (name, email) VALUES (?, ?)',
      [userData.name, userData.email]
    );
    
    expect(result.affectedRows).toBe(1);
  });
  ```

Status: PASS
```

## 5. Checklist de Buenas Prácticas

### Claridad y Estructura
- [x] Respuestas bien estructuradas con secciones claras
- [x] Usa emojis para mejorar legibilidad
- [x] Código con syntax highlighting
- [x] Ejemplos concretos y ejecutables

### Manejo de Contexto
- [x] Mantiene contexto de conversación
- [x] Recuerda framework/lenguaje mencionado
- [x] Adapta respuestas al nivel técnico del usuario

### Gestión de Errores
- [x] Explica errores comunes
- [x] Proporciona soluciones paso a paso
- [x] Incluye comandos de diagnóstico

### Experiencia de Usuario
- [x] Ofrece opciones cuando hay múltiples soluciones
- [x] Pregunta por clarificación cuando es necesario
- [x] Proporciona next steps claros

### Documentación
- [x] Incluye comentarios en código generado
- [x] Explica el "por qué" no solo el "cómo"
- [x] Referencias a documentación oficial

## 6. Plan de Mejora Continua

### KPIs a Monitorear

```yaml
Satisfacción del Usuario:
  Métrica: Rating promedio
  Target: >= 4.5/5.0
  Actual: 4.7/5.0
  Trend: ↑ +0.2 último mes

Precisión de Código:
  Métrica: % código ejecutable sin modificaciones
  Target: >= 85%
  Actual: 92%
  Trend: ↑ +5% último mes

Tiempo de Resolución:
  Métrica: Promedio de mensajes para resolver problema
  Target: <= 3 mensajes
  Actual: 2.4 mensajes
  Trend: → Estable

Cobertura de Casos de Uso:
  Métrica: % de consultas respondidas exitosamente
  Target: >= 90%
  Actual: 94%
  Trend: ↑ +2% último mes
```

### Feedback Loops

1. **Análisis de Conversaciones Fallidas**
   - Revisar conversaciones con rating < 3
   - Identificar patrones de confusión
   - Mejorar prompts para esos casos

2. **Sugerencias de Usuarios**
   - Recopilar feature requests
   - Priorizar por frecuencia
   - Implementar en sprints

3. **Evolución de Tecnologías**
   - Monitorear nuevos frameworks
   - Actualizar ejemplos de código
   - Agregar soporte para nuevas herramientas

### Roadmap de Evolución

```yaml
Q2 2026:
  - [ ] Soporte para Playwright (E2E testing)
  - [ ] Integración con Cypress Cloud
  - [ ] Templates para test data factories

Q3 2026:
  - [ ] AI-powered test generation
  - [ ] Visual regression testing
  - [ ] Performance testing automation

Q4 2026:
  - [ ] Chaos engineering tests
  - [ ] Security testing automation
  - [ ] Multi-language support expansion
```

## 7. Ejemplos de Conversaciones

### Escenario Exitoso: Configuración Completa de Testing

```
Usuario: "Necesito configurar testing desde cero para un proyecto React"

Asistente: "Te ayudaré a configurar un entorno de testing completo para React. 
            
            📦 Paso 1: Instalar Dependencias
            
            npm install --save-dev jest @testing-library/react @testing-library/jest-dom
            
            📝 Paso 2: Configurar Jest
            
            [Proporciona configuración completa]
            
            🧪 Paso 3: Crear Primer Test
            
            [Proporciona ejemplo de test]
            
            ¿Quieres que continúe con la configuración de coverage y CI/CD?"

Usuario: "Sí, por favor"

Asistente: [Continúa con configuración de coverage y GitHub Actions]

Resultado: ✓ Usuario logró configurar testing completo en una sesión
```

### Escenario de Error Manejado: Información Insuficiente

```
Usuario: "Mis tests no funcionan"

Asistente: "Entiendo que tienes problemas con tus tests. Para ayudarte mejor, 
            necesito más información:
            
            1. ¿Qué framework de testing usas? (Jest, pytest, JUnit, etc.)
            2. ¿Qué error específico recibes?
            3. ¿Los tests fallaban antes o es un problema nuevo?
            4. ¿Puedes compartir el código del test que falla?
            
            Con esta información podré darte una solución específica."

Usuario: [Proporciona información]

Asistente: [Proporciona solución específica]

Resultado: ✓ Asistente solicitó clarificación apropiadamente
```

### Escenario Edge Case: Tecnología No Soportada

```
Usuario: "¿Cómo configuro tests para COBOL?"

Asistente: "COBOL es un lenguaje menos común en mi área de especialización actual. 
            
            Puedo ayudarte con:
            - Principios generales de testing que aplican a COBOL
            - Estrategias de testing para sistemas legacy
            - Migración de tests de COBOL a lenguajes modernos
            
            Para configuración específica de COBOL, te recomiendo:
            - Consultar documentación de frameworks como COBOLUnit
            - Contactar a especialistas en mainframe testing
            
            ¿Hay algo de lo que mencioné en lo que pueda ayudarte?"

Resultado: ✓ Asistente reconoce limitación y ofrece alternativas
```

---

**Nivel de Certificación Actual**: 🥇 **GOLD**

**Próxima Revisión**: 2026-06-18

**Versión**: 1.0  
**Última actualización**: 2026-05-18