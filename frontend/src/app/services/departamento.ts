import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Departamento {
  departamentoId: number;
  nombre: string;
  ubicacion?: string;
  jefeDepartamento?: string;
  extension?: string;
}

@Injectable({
  providedIn: 'root'
})
export class DepartamentoService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/Departamentos`; 

  getAll(): Observable<Departamento[]> {
    return this.http.get<Departamento[]>(this.apiUrl);
  }

  create(data: Omit<Departamento, 'departamentoId'>): Observable<Departamento> {
    return this.http.post<Departamento>(this.apiUrl, data);
  }

  update(id: number, data: Departamento): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
