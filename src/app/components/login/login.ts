import { Component, ElementRef, ViewChild } from '@angular/core';
import { Login } from '../../models/login';
import { CubosService } from '../../services/cubos-service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-login',
    imports: [FormsModule],
    templateUrl: './login.html',
    styleUrl: './login.css',
})
export class InicioSesion {
    @ViewChild('email') email!: ElementRef;
    @ViewChild('password') password!: ElementRef;
    public usuario!: Login;

    constructor(private _service: CubosService, private _route: Router) {}

    generarToken() {
        this.usuario = {
            email: this.email.nativeElement.value,
            password: this.password.nativeElement.value,
        };
        this._service.generarToken(this.usuario).subscribe((response) => {
            localStorage.setItem('token', response.response);
            this._route.navigate(['/']).then(()=>{window.location.reload()});
        });
    }
}
