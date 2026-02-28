import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-layout',
  templateUrl: './layout.html',
  standalone: false
})
export class Layout {
  isSidebarOpen = signal(true);

  toggleSidebar() {
    this.isSidebarOpen.update(v => !v);
  }
}
