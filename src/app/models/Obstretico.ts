export interface Obstretico {
  id: number;                       // INT, PK
  id_paciente: number;             // VARCHAR(36), UUID
  menarca: number;
  fum: Date | string;
  id_ciclo: number;
  embarazo_actual: boolean;
  fecha_probable_parto: Date | string;
  gestas: number;
  partos: number;
  cesareas: number;
  abortos: number;
  planificacion_familiar: boolean;
  id_metodo_anticonceptivo: number;
  otro: string;
  fecha_ultimo_papanicolau: Date | string;
  resultado_ultimo_papanicolau: string;
  fecha_ultima_mastografia: Date | string;
  resultado_ultima_mastografia: string;
  fecha_ultimo_ultrasonido: Date | string;
  resultado_ultimo_ultrasonido: string;
  fecha_ultima_biopsia: Date | string;
  resultado_ultima_biopsia: string;
  observaciones: string;
  created_at:  Date | string;               // DATETIME -> ISO string
  updated_at:  Date | string;        // DATETIME -> ISO string or null
  }
