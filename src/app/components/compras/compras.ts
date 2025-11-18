import { Component, OnInit } from '@angular/core';
import { Compra } from '../../models/compra';
import { CubosService } from '../../services/cubos-service';

@Component({
    selector: 'app-compras',
    imports: [],
    templateUrl: './compras.html',
    styleUrl: './compras.css',
})
export class Compras implements OnInit {
    public token!: any;
    public compras!: Array<Compra>;

    constructor(private _service: CubosService) {}

    ngOnInit(): void {
        this.token = localStorage.getItem('token');
        this._service.verCompras(this.token).subscribe((response) => {
            this.compras = response;
        });
    }
}
