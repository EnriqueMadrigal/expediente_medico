import { Component, OnInit, inject ,input, signal, WritableSignal } from '@angular/core';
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
import { Obstretico } from '../../../models/Obstretico';
import { Location } from '@angular/common';



@Component({
  selector: 'app-edit-obstetricos',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-obstetricos.html',
  styleUrl: './edit-obstetricos.css',
})
export class EditObstetricos implements OnInit{

obsForm!: FormGroup;
authService: any;
  curUser!: User;
  userId =  "";
  isLoading = false;
    id = "";

  componentText1 = signal<ComponentsText[]>([]);
  componentText2 = signal<ComponentsText[]>([]);
  componentText3 = signal<ComponentsText[]>([]);

  currentObs: Obstretico = {
    id: 0,
    id_paciente: 0,
    menarca: 0,
    fum: '',
    id_ciclo: 0,
    embarazo_actual: false,
    fecha_probable_parto: '',
    gestas: 0,
    partos: 0,
    cesareas: 0,
    abortos: 0,
    planificacion_familiar: false,
    id_metodo_anticonceptivo: 0,
    otro: '',
    fecha_ultimo_papanicolau: '',
    resultado_ultimo_papanicolau: '',
    fecha_ultima_mastografia: '',
    resultado_ultima_mastografia: '',
    fecha_ultimo_ultrasonido: '',
    resultado_ultimo_ultrasonido: '',
    fecha_ultima_biopsia: '',
    resultado_ultima_biopsia: '',
    observaciones: '',
    created_at: '',
    updated_at: ''
  };   
  



constructor(private router: Router,
    private alerts: AlertService,
    private fb: FormBuilder, 
    private componentsTextService : ComponentsTextService,
    private auth: AuthService,
    private location: Location,
    private route: ActivatedRoute ) {
    this.authService = auth;
   }



  ngOnInit(): void {
    this.initForm();
    this.userId = this.auth.getUserId() ?? "0";
     //const id = this.route.snapshot.paramMap.get('id') ?? "";
      this.id = this.route.snapshot.paramMap.get('id') ?? "";

     this.safeCallComponents(this.componentText1,"19");
     this.safeCallComponents(this.componentText2,"20");

  }

initForm(): void {
  this.obsForm = new FormGroup({
    id: new FormControl(this.currentObs.id),
    id_paciente: new FormControl(this.currentObs.id_paciente),
    menarca: new FormControl(this.currentObs.menarca),
    fum: new FormControl(this.formatDate(this.currentObs.fum)),
    id_ciclo: new FormControl(this.currentObs.id_ciclo),
    embarazo_actual: new FormControl(this.currentObs.embarazo_actual),
    fecha_probable_parto: new FormControl(this.formatDate(this.currentObs.fecha_probable_parto)),
    gestas: new FormControl(this.currentObs.gestas),
    partos: new FormControl(this.currentObs.partos),
    cesareas: new FormControl(this.currentObs.cesareas),
    abortos: new FormControl(this.currentObs.abortos),
    planificacion_familiar: new FormControl(this.currentObs.planificacion_familiar),
    id_metodo_anticonceptivo: new FormControl(this.currentObs.id_metodo_anticonceptivo),
    otro: new FormControl(this.currentObs.otro),
    fecha_ultimo_papanicolau: new FormControl(this.formatDate(this.currentObs.fecha_ultimo_papanicolau)),
    resultado_ultimo_papanicolau: new FormControl(this.currentObs.resultado_ultimo_papanicolau),
    fecha_ultima_mastografia: new FormControl(this.formatDate(this.currentObs.fecha_ultima_mastografia)),
    resultado_ultima_mastografia: new FormControl(this.currentObs.resultado_ultima_mastografia),
    fecha_ultimo_ultrasonido: new FormControl(this.formatDate(this.currentObs.fecha_ultimo_ultrasonido)),
    resultado_ultimo_ultrasonido: new FormControl(this.currentObs.resultado_ultimo_ultrasonido),
    fecha_ultima_biopsia: new FormControl(this.formatDate(this.currentObs.fecha_ultima_biopsia)),
    resultado_ultima_biopsia: new FormControl(this.currentObs.resultado_ultima_biopsia),
    observaciones: new FormControl(this.currentObs.observaciones)
    //created_at: new FormControl(this.currentObs.created_at),
    //updated_at: new FormControl(this.currentObs.updated_at)
  });



}


 private formatDate(date: Date | string): string {
    const d = new Date(date);
    const month = '' + (d.getMonth() + 1);
    const day = '' + d.getDate();
    const year = d.getFullYear();
    return [year, month.padStart(2, '0'), day.padStart(2, '0')].join('-');
  }

 onSubmit(): void {
  const datosObtreticos:  Obstretico = this.obsForm.value;
   this.isLoading = true;
      datosObtreticos.id = Number(this.obsForm.get('id')?.value) || 0;
      datosObtreticos.id_paciente = Number(this.id);
console.log(datosObtreticos);

 }

clickCancel(){
     this.location.back();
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



}
