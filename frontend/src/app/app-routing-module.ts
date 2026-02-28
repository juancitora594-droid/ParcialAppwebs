import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Layout } from './components/layout/layout';
import { Departamentos } from './pages/departamentos/departamentos';
import { Empleados } from './pages/empleados/empleados';
import { Asignaciones } from './pages/asignaciones/asignaciones';

const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: '', redirectTo: 'departamentos', pathMatch: 'full' },
      { path: 'departamentos', component: Departamentos },
      { path: 'empleados', component: Empleados },
      { path: 'asignaciones', component: Asignaciones }
    ]
  },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
