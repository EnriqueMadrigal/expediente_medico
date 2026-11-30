export interface ListadoEnfermedades {
  id: number;                       // INT, PK
  id_enfermedad: number;
  nombreEnfermedad: string;
  nombreTipo: string;
  fecha: Date | string;
}
