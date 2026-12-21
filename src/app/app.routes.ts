import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { Dashboard } from './components/dashboard/dashboard';
import { authGuard } from './guards/auth-guard';

import { ListadoPacientes } from './components/pages/listado-pacientes/listado-pacientes';
import { Unauthorized } from './components/pages/unauthorized/unauthorized';
import { EditPaciente } from './components/pages/edit-paciente/edit-paciente';
import { SelecionaPaciente } from './components/pages/seleciona-paciente/seleciona-paciente';
import { SelecionaHistoria } from './components/pages/seleciona-historia/seleciona-historia';
import { EditHeredoFamiliares } from './components/pages/edit-heredo-familiares/edit-heredo-familiares';
import { EditAntecedentesPersonales } from './components/pages/edit-antecedentes-personales/edit-antecedentes-personales';
import { EditTraumatismo } from './components/pages/edit-traumatismo/edit-traumatismo';
import { EditEnfermedades } from './components/pages/edit-enfermedades/edit-enfermedades';
import { AddEnfermedad } from './components/pages/add-enfermedad/add-enfermedad';
import { EditObstetricos } from './components/pages/edit-obstetricos/edit-obstetricos';

export const routes: Routes = [
{
    path:'',
    redirectTo: 'dashboard',
    pathMatch: 'full'
},
{
    path: 'unauthorized',
    component: Unauthorized
},
{
    path: 'login',
    component: Login
},
{
    path: 'register',
    component: Register
}
,
{
    path: 'dashboard',
    component: Dashboard,
    canActivate: [authGuard],
    data: {roles: ['1','2']}
},
{
    path: 'listadopacientes',
    component: ListadoPacientes,
    canActivate: [authGuard],
    data: {roles: ['1','2']}
},
{
    path: 'editPaciente/:id',
    component: EditPaciente,
    canActivate: [authGuard],
    data: {roles: ['1','2']}
},
{
    path: 'seleccionaPacientes',
    component: SelecionaPaciente,
    canActivate: [authGuard],
    data: {roles: ['1','2']}
},
{
    path: 'seleccionaHistoria/:id',
    component: SelecionaHistoria,
    canActivate: [authGuard],
    data: {roles: ['1','2']}
},
{
    path: 'editHeredoFamiliares/:id',
    component: EditHeredoFamiliares,
    canActivate: [authGuard],
    data: {roles: ['1','2']}
},
{
    path: 'editAntecedentesPersonales/:id',
    component: EditAntecedentesPersonales,
    canActivate: [authGuard],
    data: {roles: ['1','2']}
},
{
    path:'editTraumatismo/:id',
    component:EditTraumatismo,
    canActivate: [authGuard],
    data: {roles: ['1','2']}
},
{
    path:'editEnfermedades/:id',
    component:EditEnfermedades,
    canActivate: [authGuard],
    data: {roles: ['1','2']}
},
{
    path:'addEnfermedad/:id',
    component:AddEnfermedad,
    canActivate: [authGuard],
    data: {roles: ['1','2']}
},
{
    path:'editObstetricos/:id',
    component:EditObstetricos,
    canActivate: [authGuard],
    data: {roles: ['1','2']}
},


{
    path:'**',
    redirectTo: 'dashboard',
    pathMatch: 'full'
},


];
