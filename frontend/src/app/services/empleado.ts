import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Empleado {
  empleadoId: number;
  nombre: string;
  apellido: string;
  email?: string;
  telefono?: string;
}

@Injectable({
  providedIn: 'root'
})
export class EmpleadoService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/Empleados`;

  getAll(): Observable<Empleado[]> {
    return this.http.get<Empleado[]>(this.apiUrl);
  }

  create(data: Omit<Empleado, 'empleadoId'>): Observable<Empleado> {
    return this.http.post<Empleado>(this.apiUrl, data);
  }

  update(id: number, data: Empleado): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
