import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { tap } from 'rxjs';
import {Enfermedad} from '../models/Enfermedad';
import { Observable } from 'rxjs';
import { ResponseData } from '../models/ResponseData';
import { ListadoEnfermedades } from '../models/ListadoEnfermedades';

@Injectable({
    providedIn: 'root'
})
export class EnfermedadService {
    headers: HttpHeaders;
    requestOptions: Object;

    private EnfermedadUrl = '/api/enfermedades/';
    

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


public register(enfermedad: Enfermedad) {


const httpOptions = {
 headers: new HttpHeaders({
   'Content-Type': 'application/json'
 }),
 withCredentials: true
};

    return this.http.post<any>(`${this.EnfermedadUrl}`, enfermedad , httpOptions).pipe(
      tap(res => {
        //localStorage.setItem('token', res.access_token);
        console.log(res);
      })
    );
  }

public update(enfermedad: Enfermedad) {


const httpOptions = {
 headers: new HttpHeaders({
   'Content-Type': 'application/json'
 }),
 withCredentials: true
};

    return this.http.put<any>(`${this.EnfermedadUrl}`, enfermedad , httpOptions).pipe(
      tap(res => {
        //localStorage.setItem('token', res.access_token);
        console.log(res);
      })
    );
  }



    
     public getEnfermedad(id: string): Observable<Enfermedad> {
        return this.http.get<Enfermedad>(this.EnfermedadUrl + id, {});
    }

  public getEnfermedades(id: string): Observable<Enfermedad[]> {
        return this.http.get<Enfermedad[]>(this.EnfermedadUrl + id, {});
    }

  public getListadoEnfermedades(id: string): Observable<ListadoEnfermedades[]> {
        return this.http.get<ListadoEnfermedades[]>(this.EnfermedadUrl + id, {});
    }


     public deleteEnfermedad(id: string): Observable<ResponseData> {
        return this.http.delete<ResponseData>(this.EnfermedadUrl + id, {});
    }



}
