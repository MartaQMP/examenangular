import { Component, OnInit } from '@angular/core';
import { CubosService } from '../../services/cubos-service';
import { Perfil } from '../../models/perfil';
import { RouterLink } from "@angular/router";

@Component({
    selector: 'app-perfil',
    imports: [RouterLink],
    templateUrl: './perfil.html',
    styleUrl: './perfil.css',
})
export class PerfilUsuario implements OnInit {
    public perfil!: Perfil;
    public token!: any;

    constructor(private _service: CubosService) {}

    ngOnInit(): void {
        this.token = localStorage.getItem('token');
        this._service.getPerfil(this.token).subscribe((response) => {
            this.perfil = response;
        });
    }
}
