import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { tap } from 'rxjs';
import { Observable } from 'rxjs';
import { ResponseData } from '../models/ResponseData';
import { TiposEnfermedades } from '../models/TiposEnfermedades';

@Injectable({
    providedIn: 'root'
})
export class TiposEnfermedadService {
    headers: HttpHeaders;
    requestOptions: Object;

    private EnfermedadUrl = '/api/tiposenfermedades/';
    

    constructor(
        private http: HttpClient) {
            this.headers = new HttpHeaders({
            'accept':'*/*'
        });
        this.requestOptions = {
            headers: this.headers,
            responseType: 'text'
        }
    }

    
     public getEnfermedad(id: string): Observable<TiposEnfermedades> {
        return this.http.get<TiposEnfermedades>(this.EnfermedadUrl + id, {});
    }

  public getEnfermedades(): Observable<TiposEnfermedades[]> {
        return this.http.get<TiposEnfermedades[]>(this.EnfermedadUrl, {});
    }




}
