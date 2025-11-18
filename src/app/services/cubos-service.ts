import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { Cubo } from '../models/cubo';
import { Login } from '../models/login';
import { Observable } from 'rxjs';
import { Compra } from '../models/compra';
import { Perfil } from '../models/perfil';

@Injectable({
    providedIn: 'root',
})
export class CubosService {
    constructor(private _http: HttpClient) {}
    getCubos(): Observable<Array<Cubo>> {
        let request = 'api/cubos';
        return this._http.get<Array<Cubo>>(environment.urlCubos + request);
    }
    getMarcasCubos(): Observable<Array<string>> {
        let request = 'api/cubos/marcas';
        return this._http.get<Array<string>>(environment.urlCubos + request);
    }
    getMarcaCubos(marca: string): Observable<Array<Cubo>> {
        let request = 'api/cubos/cubosmarca/' + marca;
        return this._http.get<Array<Cubo>>(environment.urlCubos + request);
    }
    generarToken(usuario: Login): Observable<any> {
        let request = 'api/manage/login';
        return this._http.post(environment.urlCubos + request, usuario);
    }
    verCompras(token: string): Observable<Array<Compra>> {
        let request = 'api/compra/comprasusuario';
        return this._http.get<Array<Compra>>(environment.urlCubos + request, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
    }
    realizarCompra(token: string, idCubo: number): Observable<any> {
        let request = 'api/compra/insertarpedido/' + idCubo;
        return this._http.post(environment.urlCubos + request, '', {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
    }
    getPerfil(token: string): Observable<Perfil> {
        let request = 'api/manage/perfilusuario';
        return this._http.get<Perfil>(environment.urlCubos + request, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
    }
}
