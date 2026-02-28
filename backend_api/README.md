

**Ejemplo de `.env`:**

```
DB_CONNECTION_STRING=Server=TU_SERVIDOR;Database=bdempresa;Trusted_Connection=True;TrustServerCertificate=True;
```

### Departamentos

- **GET /api/Departamentos**: Lista todos los departamentos. (No body)
- **GET /api/Departamentos/{id}**: Obtiene un departamento específico. (No body)
- **POST /api/Departamentos**: Crea un departamento.
  **Body (JSON):**
  ```json
  {
    "nombre": "Recursos Humanos",
    "ubicacion": "Piso 4",
    "jefeDepartamento": "Ana Lopez",
    "extension": "401"
  }
  ```
- **PUT /api/Departamentos/{id}**: Modifica un departamento (pasar el mismo id en la url y en el json).
  **Body (JSON):**
  ```json
  {
    "departamentoId": 1,
    "nombre": "Recursos Humanos y Selección",
    "ubicacion": "Piso 5",
    "jefeDepartamento": "Ana Lopez",
    "extension": "402"
  }
  ```
- **DELETE /api/Departamentos/{id}**: Elimina un departamento. (No body)

---

### Empleados

- **GET /api/Empleados**: Lista todos los empleados. (No body)
- **GET /api/Empleados/{id}**: Obtiene un empleado específico. (No body)
- **POST /api/Empleados**: Crea un empleado.
  **Body (JSON):**
  ```json
  {
    "nombre": "Juan",
    "apellido": "Perez",
    "email": "juan.perez@empresa.com",
    "telefono": "555-1234"
  }
  ```
- **PUT /api/Empleados/{id}**: Modifica un empleado.
  **Body (JSON):**
  ```json
  {
    "empleadoId": 1,
    "nombre": "Juan Carlos",
    "apellido": "Perez",
    "email": "juan.perez@empresa.com",
    "telefono": "555-1234"
  }
  ```
- **DELETE /api/Empleados/{id}**: Elimina un empleado. (No body)

---

### Asignaciones (Transaccional)

- **GET /api/Asignaciones**: Lista todas las asignaciones incluyendo detalles de empleado y departamento (gracias a EF Core). (No body)
- **GET /api/Asignaciones/{id}**: Obtiene una asignación por ID. (No body)
- **POST /api/Asignaciones**: Crea una asignación relacionando un empleado con un departamento.
  **Body (JSON):**
  ```json
  {
    "empleadoId": 1,
    "departamentoId": 1,
    "cargo": "Analista de RRHH",
    "fechaAsignacion": "2023-10-01T00:00:00",
    "estado": "Activo",
    "observaciones": "Asignación inicial"
  }
  ```
  _(Nota: `fechaFin` es opcional/nulo)._
- **PUT /api/Asignaciones/{id}**: Modifica una asignación.
  **Body (JSON):**
  ```json
  {
    "asignacionId": 1,
    "empleadoId": 1,
    "departamentoId": 1,
    "cargo": "Jefe de Área",
    "fechaAsignacion": "2023-10-01T00:00:00",
    "fechaFin": null,
    "estado": "Activo",
    "observaciones": "Promoción"
  }
  ```
- **DELETE /api/Asignaciones/{id}**: Elimina una asignación. (No body)
