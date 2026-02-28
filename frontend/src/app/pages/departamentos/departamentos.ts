import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { DepartamentoService, Departamento } from '../../services/departamento';
import { ToastService } from '../../services/toast';

@Component({
  selector: 'app-departamentos',
  templateUrl: './departamentos.html',
  standalone: false
})
export class Departamentos implements OnInit {
  private service = inject(DepartamentoService);
  private toast = inject(ToastService);

  data = signal<Departamento[]>([]);
  searchTerm = signal('');
  
  // Modal State
  isModalOpen = signal(false);
  isDeleteModalOpen = signal(false);
  modalMode = signal<'create' | 'edit'>('create');
  
  // Current item
  currentItem = signal<Partial<Departamento>>({});
  
  filteredData = computed(() => {
    const term = this.searchTerm().toLowerCase();
    if (!term) return this.data();
    return this.data().filter(d => 
      d.nombre.toLowerCase().includes(term) || 
      (d.ubicacion?.toLowerCase() || '').includes(term) ||
      (d.jefeDepartamento?.toLowerCase() || '').includes(term)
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

  openEditModal(item: Departamento) {
    this.modalMode.set('edit');
    this.currentItem.set({ ...item });
    this.isModalOpen.set(true);
  }

  openDeleteModal(item: Departamento) {
    this.currentItem.set(item);
    this.isDeleteModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
    this.isDeleteModalOpen.set(false);
  }

  save() {
    const item = this.currentItem() as Departamento;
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
      this.service.update(item.departamentoId, item).subscribe({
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
    const id = this.currentItem().departamentoId;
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
