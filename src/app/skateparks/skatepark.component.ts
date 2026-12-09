import { Component, Pipe, Input, PipeTransform, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

import { Skatepark } from './skatepark.model';
import { ActivatedRoute } from '@angular/router';
import { SkateparkService } from './skatepark.service';

@Component({
    // eslint-disable-next-line @angular-eslint/component-selector
    selector: 'skatepark',
    templateUrl: './skatepark.component.html',
    styleUrls: ['./skatepark.style.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})

export class SkateparkComponent implements OnInit {

    public skatepark: Skatepark;
    public isLoading: boolean;
    public errorMessage: string;

    // eslint-disable-next-line @angular-eslint/no-empty-lifecycle-method
    ngOnInit() {
    }

    constructor(
    private route: ActivatedRoute,
    private service: SkateparkService
    ) {
        this.skatepark = new Skatepark;
        this.route.params.subscribe(routeParams => {
            this.loadSkatepark(
                routeParams.state,
                routeParams.city,
                routeParams.skatepark,
            );
        });
    }

    public loadSkatepark(state: any, city: any, skatepark: string) {
        this.isLoading = true;

        // TODO: this should make a call to get the cities for a specific state
        //       it will require an update to the skatepark-api for states/:state to return only the cities
        this.service.getSkateparkByName(state, city, skatepark)
        .subscribe(result => {
            this.skatepark = result;
            this.isLoading = false;
        }, error => {
            this.errorMessage = <any>error;
            this.isLoading = false;
        });
    }
}

@Pipe({
    name: 'safeHtml',
    standalone: false
})
export class Safe implements PipeTransform {
    constructor(private sanitizer: DomSanitizer) { }

    transform(style: string | null | undefined) {
        return style == null ? null : this.sanitizer.bypassSecurityTrustHtml(style);
    }
}
