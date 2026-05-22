import { Component, signal } from '@angular/core'

@Component({
    //templateUrl
    templateUrl: './counter-page.component.html'
})
export class CounterPageComponent {
    counter = 10;
    counterSignal = signal(10);

    increseBy(value: number) {
        this.counter += value;
        this.counterSignal.update(current => current + value);
    }

    resetCounter() {
        this.counter = 0;
        this.counterSignal.set(0);
    }
}