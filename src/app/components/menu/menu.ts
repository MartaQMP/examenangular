import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CubosService } from '../../services/cubos-service';

@Component({
    selector: 'app-menu',
    imports: [RouterLink],
    templateUrl: './menu.html',
    styleUrl: './menu.css',
})
export class Menu implements OnInit {
    public marcas!: Array<string>;
    public token: any = localStorage.getItem('token');

    constructor(private _service: CubosService, private _route: Router) {}

    ngOnInit(): void {
        this.token = localStorage.getItem('token');
        this._service.getMarcasCubos().subscribe((response) => {
            this.marcas = response;
        });
    }

    cerrarSesion() {
        localStorage.clear();
        this.token = '';
        this._route.navigate(['/home']);
    }
}
