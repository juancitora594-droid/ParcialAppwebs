import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { AsignacionService, Asignacion } from '../../services/asignacion';
import { DepartamentoService, Departamento } from '../../services/departamento';
import { EmpleadoService, Empleado } from '../../services/empleado';
import { ToastService } from '../../services/toast';

@Component({
  selector: 'app-asignaciones',
  templateUrl: './asignaciones.html',
  standalone: false
})
export class Asignaciones implements OnInit {
  private service = inject(AsignacionService);
  private deptoService = inject(DepartamentoService);
  private empService = inject(EmpleadoService);
  private toast = inject(ToastService);

  data = signal<Asignacion[]>([]);
  empleados = signal<Empleado[]>([]);
  departamentos = signal<Departamento[]>([]);

  searchTerm = signal('');
  
  isModalOpen = signal(false);
  isDeleteModalOpen = signal(false);
  modalMode = signal<'create' | 'edit'>('create');
  
  currentItem = signal<Partial<Asignacion>>({ estado: 'Activo' });
  
  filteredData = computed(() => {
    const term = this.searchTerm().toLowerCase();
    if (!term) return this.data();
    return this.data().filter(d => 
      d.cargo.toLowerCase().includes(term) ||
      d.estado.toLowerCase().includes(term) ||
      (d.empleado?.nombre.toLowerCase().includes(term)) ||
      (d.departamento?.nombre.toLowerCase().includes(term))
    );
  });

  ngOnInit() {
    this.loadData();
    this.loadRelations();
  }

  loadData() {
    this.service.getAll().subscribe({
      next: (res) => this.data.set(res),
      error: () => this.toast.show('Error al cargar asignaciones', 'error')
    });
  }

  loadRelations() {
    this.deptoService.getAll().subscribe(res => this.departamentos.set(res));
    this.empService.getAll().subscribe(res => this.empleados.set(res));
  }

  openCreateModal() {
    this.modalMode.set('create');
    const today = new Date().toISOString().substring(0, 16);
    this.currentItem.set({ estado: 'Activo', fechaAsignacion: today });
    this.isModalOpen.set(true);
  }

  openEditModal(item: Asignacion) {
    this.modalMode.set('edit');
    // Format dates for datetime-local input
    let formattedItem = { ...item };
    if (formattedItem.fechaAsignacion) {
      formattedItem.fechaAsignacion = new Date(formattedItem.fechaAsignacion).toISOString().substring(0, 16);
    }
    if (formattedItem.fechaFin) {
      formattedItem.fechaFin = new Date(formattedItem.fechaFin).toISOString().substring(0, 16);
    }
    this.currentItem.set(formattedItem);
    this.isModalOpen.set(true);
  }

  openDeleteModal(item: Asignacion) {
    this.currentItem.set(item);
    this.isDeleteModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
    this.isDeleteModalOpen.set(false);
  }

  save() {
    const item = { ...this.currentItem() } as Asignacion;
    
    // Clean up relations to avoid payload issues
    delete (item as any).empleado;
    delete (item as any).departamento;

    if (this.modalMode() === 'create') {
      this.service.create(item).subscribe({
        next: () => {
          this.toast.show('Se guardo correctamente', 'success');
          this.loadData();
          this.closeModal();
        },
        error: () => this.toast.show('Error al guardar', 'error')
      });
    } else {
      this.service.update(item.asignacionId, item).subscribe({
        next: () => {
          this.toast.show('Se guardo correctamente', 'success');
          this.loadData();
          this.closeModal();
        },
        error: () => this.toast.show('Error al actualizar', 'error')
      });
    }
  }

  confirmDelete() {
    const id = this.currentItem().asignacionId;
    if (id) {
      this.service.delete(id).subscribe({
        next: () => {
          this.toast.show('Eliminado correctamente', 'success');
          this.loadData();
          this.closeModal();
        },
        error: () => this.toast.show('Error al eliminar', 'error')
      });
    }
  }
}
