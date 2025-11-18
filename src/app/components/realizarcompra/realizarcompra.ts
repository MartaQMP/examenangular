import { Component, ElementRef, NgModule, OnInit, ViewChild } from '@angular/core';
import { CubosService } from '../../services/cubos-service';
import { Router } from '@angular/router';
import { Cubo } from '../../models/cubo';
import { FormsModule, NgModel } from '@angular/forms';

@Component({
    selector: 'app-realizarcompra',
    imports: [FormsModule],
    templateUrl: './realizarcompra.html',
    styleUrl: './realizarcompra.css',
})
export class Realizarcompra implements OnInit {
    @ViewChild('cuboElegido') cuboElegido!: ElementRef;
    public token!: any;
    public cubos!: Array<Cubo>;

    constructor(private _service: CubosService, private _route: Router) {}

    ngOnInit(): void {
        this.token = localStorage.getItem('token');
        this._service.getCubos().subscribe((responde) => {
            this.cubos = responde;
        });
    }

    hacerCompra() {
        this.token = localStorage.getItem('token');
        let elegido = this.cuboElegido.nativeElement.value;
        console.log(elegido);
        this._service.realizarCompra(this.token, elegido).subscribe(() => {
            this._route.navigate(['/compras']);
        });
    }
}
