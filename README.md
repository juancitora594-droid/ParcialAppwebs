<img width="1348" height="632" alt="image" src="https://github.com/user-attachments/assets/dfa4bd17-4e25-4fe5-a717-4d5e2e832a93" />
<img width="1342" height="617" alt="image" src="https://github.com/user-attachments/assets/5cd0f8fa-15a3-4a27-a679-b939e74a215d" />
<img width="1353" height="624" alt="image" src="https://github.com/user-attachments/assets/8d0cf964-c484-49f0-9a48-898d2d0d23a3" />
<img width="1352" height="627" alt="image" src="https://github.com/user-attachments/assets/8427e5c9-36f0-4a0c-9894-7223e8c8b8be" />
<img width="1360" height="638" alt="image" src="https://github.com/user-attachments/assets/e3065bec-06b3-4909-923d-f136b0493507" />
<img width="1352" height="631" alt="image" src="https://github.com/user-attachments/assets/77eb80b9-a959-483e-be5b-1b3e011975d6" />
<img width="1356" height="631" alt="image" src="https://github.com/user-attachments/assets/da357020-61f9-411d-b654-5e6a7ffe80a8" />
<img width="1352" height="625" alt="image" src="https://github.com/user-attachments/assets/41cb25bc-ab63-46f1-8f10-9f3aa1dd1ae0" />
<img width="1359" height="627" alt="image" src="https://github.com/user-attachments/assets/b9be6197-e287-4a91-8841-4bfa31e94119" />
<img width="1353" height="634" alt="image" src="https://github.com/user-attachments/assets/1efaadeb-f8ea-4511-8c79-30f1e2099448" />
<img width="1361" height="631" alt="image" src="https://github.com/user-attachments/assets/29801292-600b-403b-8ebf-b8d40e2b2edb" />
<img width="1359" height="630" alt="image" src="https://github.com/user-attachments/assets/d5ab82da-fc6c-4e32-a9ab-8743e86e31a9" />
<img width="524" height="505" alt="image" src="https://github.com/user-attachments/assets/56f36b2f-e37a-440c-a9c6-4e2caba912ba" />


# Para ejecutar el backend en Postman o Bruno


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
