import { Injectable, signal } from '@angular/core';

export interface ToastMessage {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  messages = signal<ToastMessage[]>([]);
  private idCounter = 0;

  show(message: string, type: 'success' | 'error' | 'info' = 'success') {
    const id = this.idCounter++;
    this.messages.update(m => [...m, { id, message, type }]);
    
    setTimeout(() => {
      this.remove(id);
    }, 3500);
  }

  remove(id: number) {
    this.messages.update(m => m.filter(x => x.id !== id));
  }
}
