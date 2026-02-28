import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Layout } from './components/layout/layout';
import { Departamentos } from './pages/departamentos/departamentos';
import { Empleados } from './pages/empleados/empleados';
import { Asignaciones } from './pages/asignaciones/asignaciones';
import { Toast } from './components/toast/toast';

@NgModule({
  declarations: [App, Layout, Departamentos, Empleados, Asignaciones, Toast],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners(), provideHttpClient()],
  bootstrap: [App],
})
export class AppModule {}
