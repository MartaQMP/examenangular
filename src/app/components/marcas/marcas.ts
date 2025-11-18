import { Component, OnInit } from '@angular/core';
import { Cubo } from '../../models/cubo';
import { CubosService } from '../../services/cubos-service';
import { ActivatedRoute, Params } from '@angular/router';

@Component({
    selector: 'app-marcas',
    imports: [],
    templateUrl: './marcas.html',
    styleUrl: './marcas.css',
})
export class Marcas implements OnInit {
    public marca!: string;
    public cubosMarca!: Array<Cubo>;

    constructor(private _service: CubosService, private _parametro: ActivatedRoute) {}

    ngOnInit(): void {
        this._parametro.params.subscribe((parametros: Params) => {
            if (parametros['marca'] != null) {
                this.marca = parametros['marca'];
            }
            console.log(this.marca);
            this._service.getMarcaCubos(this.marca).subscribe((response) => {
                this.cubosMarca = response;
            });
        });
    }
}
