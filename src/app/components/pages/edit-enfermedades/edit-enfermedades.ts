import { Component, OnInit, inject ,input, signal, WritableSignal, AfterViewInit } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AlertService } from '../../../services/alertServices';
import { HttpErrorResponse } from '@angular/common/http';
import { AuthService } from '../../../services/auth';
import { User } from '../../../models/User';
import { firstValueFrom } from 'rxjs';
import { ResponseData } from '../../../models/ResponseData';
import { ComponentsTextService } from '../../../services/componentsText.service';
import { ComponentsText } from '../../../models/ComponentsText';
import { Location } from '@angular/common';
import { Enfermedades } from '../../../models/Enfermedades';
import { Enfermedad } from '../../../models/Enfermedad';
import { RouterLink } from '@angular/router';
import { EnfermedadService } from '../../../services/enfermedad.service';
import { SimpleData } from '../../../models/SimpleData';

interface ListadoEnfermedades {
    id_enfermedad: number;
    nombre_enfermedad: string;
    fecha: Date | string;
  }



@Component({
  selector: 'app-edit-enfermedades',
  imports: [ReactiveFormsModule, RouterLink], 
  templateUrl: './edit-enfermedades.html',
  styleUrl: './edit-enfermedades.css',
})
export class EditEnfermedades implements OnInit{

  

authService: any;
  curUser!: User;
  userId =  "";
  isLoading = false;
  id = "";


  EnfermedadesCardioVascular = signal<Enfermedad[]>([]);


    componentText1 = signal<ComponentsText[]>([]);
  nombreEnfermedades: SimpleData[] = [];
  listadoEnfermedades: ListadoEnfermedades[] = [];



constructor(private router: Router,
    private alerts: AlertService,
    private fb: FormBuilder, 
    private componentsTextService : ComponentsTextService,
    private auth: AuthService,
    private location: Location,
    private enfermedadesService: EnfermedadService,
    private route: ActivatedRoute) {
    this.authService = auth;
   }


ngOnInit(): void {
this.userId = this.auth.getUserId() ?? "0";
     //const id = this.route.snapshot.paramMap.get('id') ?? "";
     this.id = this.route.snapshot.paramMap.get('id') ?? "";
     
     this.nombreEnfermedades.push(new SimpleData(0,'Ninguna'));
     this.nombreEnfermedades.push(new SimpleData(1,'Enfermedad Cardiovascular'));
     this.nombreEnfermedades.push(new SimpleData(2,'Metabolica y endocrinas'));
     this.nombreEnfermedades.push(new SimpleData(3,'Respiratorias'));
     this.nombreEnfermedades.push(new SimpleData(4,'Neurologicas'));
     this.nombreEnfermedades.push(new SimpleData(5,'Geneticas/Heriditarias'));

     
     //this.safeCallComponents(this.componentText1,"18"); // Enfermedades
     this.safeCall();
}

async safeCall() {
   

      this.enfermedadesService.getEnfermedades(this.id).subscribe({
        next: (data) => {
           //this.pacientes = [...this.pacientes, data];   
                    this.EnfermedadesCardioVascular.update(currentItems => data);   
          
          console.log(this.EnfermedadesCardioVascular);
          this.listaEnfermedades();

        },
        error: (err) => {
          console.error("Error reading pacientes");
        }

      });

    //const data = await firstValueFrom(this.pacienteService.getPacientes()); 

  
}


async safeCallComponents(arraySignal: WritableSignal<ComponentsText[]>, id: string) {
   

      this.componentsTextService.getComponents(id).subscribe({
        next: (data) => {
                    //this.pacientes = [...this.pacientes, data];   
          //this.componentText1.update(currentItems => data);   
          arraySignal.update(currentItems => data);   
          //arraySignal.update(() => [...data]);
          
          console.log(this.componentText1);
          console.log(data);

        },
        error: (err) => {
          console.error("Error reading Sexos");
          return [];
        }

      });

    //const data = await firstValueFrom(this.pacienteService.getPacientes()); 

  
}


listaEnfermedades() {
  for(const object of this.EnfermedadesCardioVascular()) {
    this.listadoEnfermedades.push({
      id_enfermedad: object.id,
      nombre_enfermedad: "nombre",
      fecha: object.fecha

    })
  }
}

clickDelete(id: number) {
 
  console.log("Delete:" + id.toString());
  
  if(confirm("Esta Seguro de eliminar al paciente ?")) {
 
}

}

clickEnfermedadNueva() {

    this.router.navigate(['/addEnfermedad/'+this.id]);

  console.log("Add:");
}


}
