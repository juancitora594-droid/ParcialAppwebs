import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { EmpleadoService, Empleado } from '../../services/empleado';
import { ToastService } from '../../services/toast';

@Component({
  selector: 'app-empleados',
  templateUrl: './empleados.html',
  standalone: false
})
export class Empleados implements OnInit {
  private service = inject(EmpleadoService);
  private toast = inject(ToastService);

  data = signal<Empleado[]>([]);
  searchTerm = signal('');
  
  // Modal State
  isModalOpen = signal(false);
  isDeleteModalOpen = signal(false);
  modalMode = signal<'create' | 'edit'>('create');
  
  // Current item
  currentItem = signal<Partial<Empleado>>({});
  
  filteredData = computed(() => {
    const term = this.searchTerm().toLowerCase();
    if (!term) return this.data();
    return this.data().filter(d => 
      d.nombre.toLowerCase().includes(term) || 
      d.apellido.toLowerCase().includes(term) ||
      (d.email?.toLowerCase() || '').includes(term) ||
      (d.telefono?.toLowerCase() || '').includes(term)
    );
  });

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.service.getAll().subscribe({
      next: (res) => this.data.set(res),
      error: () => this.toast.show('Error al cargar datos', 'error')
    });
  }

  openCreateModal() {
    this.modalMode.set('create');
    this.currentItem.set({});
    this.isModalOpen.set(true);
  }

  openEditModal(item: Empleado) {
    this.modalMode.set('edit');
    this.currentItem.set({ ...item });
    this.isModalOpen.set(true);
  }

  openDeleteModal(item: Empleado) {
    this.currentItem.set(item);
    this.isDeleteModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
    this.isDeleteModalOpen.set(false);
  }

  save() {
    const item = this.currentItem() as Empleado;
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
      this.service.update(item.empleadoId, item).subscribe({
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
    const id = this.currentItem().empleadoId;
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
