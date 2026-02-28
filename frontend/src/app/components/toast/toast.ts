import { Component, inject } from '@angular/core';
import { ToastService } from '../../services/toast';

@Component({
  selector: 'app-toast',
  templateUrl: './toast.html',
  standalone: false
})
export class Toast {
  toastService = inject(ToastService);
}
