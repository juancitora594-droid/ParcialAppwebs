import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Departamento } from './departamento';
import { Empleado } from './empleado';
import { environment } from '../../environments/environment';

export interface Asignacion {
  asignacionId: number;
  empleadoId: number;
  departamentoId: number;
  cargo: string;
  fechaAsignacion: string;
  fechaFin?: string | null;
  estado: string;
  observaciones?: string;
  empleado?: Empleado;
  departamento?: Departamento;
}

@Injectable({
  providedIn: 'root'
})
export class AsignacionService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/Asignaciones`;

  getAll(): Observable<Asignacion[]> {
    return this.http.get<Asignacion[]>(this.apiUrl);
  }

  create(data: Omit<Asignacion, 'asignacionId' | 'empleado' | 'departamento'>): Observable<Asignacion> {
    return this.http.post<Asignacion>(this.apiUrl, data);
  }

  update(id: number, data: Omit<Asignacion, 'empleado' | 'departamento'>): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
