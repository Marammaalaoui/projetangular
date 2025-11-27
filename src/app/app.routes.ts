import { Routes } from '@angular/router';
import { Connexion } from './connexion/connexion';
import { Inscription } from './inscription/inscription';
import { Acceuil } from './acceuil/acceuil';

export const routes: Routes = [
    {path: 'connexion', component: Connexion},
    {path: 'inscription', component:Inscription},
    {path:'acceuil', component:Acceuil},
    {path:'', redirectTo:'/acceuil', pathMatch:'full'},

];
