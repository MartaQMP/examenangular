import { Component, OnInit } from '@angular/core';
import { Cubo } from '../../models/cubo';
import { CubosService } from '../../services/cubos-service';

@Component({
    selector: 'app-home',
    imports: [],
    templateUrl: './home.html',
    styleUrl: './home.css',
})
export class Home implements OnInit {
    public cubos!: Array<Cubo>;

    constructor(private _service: CubosService) {}

    ngOnInit(): void {
        this._service.getCubos().subscribe((response) => {
            this.cubos = response;
        });
    }
}
