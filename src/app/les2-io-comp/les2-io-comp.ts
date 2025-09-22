import { Component, EventEmitter, input, Input, model, output, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'les2-inp',
  imports: [FormsModule],
  template: `<fieldset>
    <legend>Inp</legend>
    <input [(ngModel)]="inp"/>
    inp={{inp}}
  </fieldset>`
})
export class InpComponent {
  @Input() inp = '-default-'
}

@Component({
  selector: 'les2-inp-neo',
  template: `<fieldset>
  inp = {{inp()}}
  </fieldset>`
})
export class InpNeo {
  inp = input('-default-');
}

@Component({
  selector: 'les2-setter',
  imports: [FormsModule],
  template: `<fieldset>
    <legend>InpSetter</legend>
    <input [(ngModel)]="inp"/>
    inp={{inp}}
  </fieldset>`
})
export class InpSetter {
  _inp = '-default-';
  @Input() set inp(x: string) {
    if (x.length <= 7) this._inp = x;
  }
  get inp() {
    return this._inp;
  }
}

@Component({
  selector: 'les2-out',
  imports: [FormsModule],
  template: `<input  [(ngModel)]="val">
  <button (click)="out.emit(val)">ok</button>`
})
export class OutComponent {
  val = '-default-';
  @Output() out = new EventEmitter;
}

@Component({
  selector: 'les2-out-neo',
  imports: [FormsModule],
  template: `<input  [(ngModel)]="val">
  <button (click)="out.emit(val)">ok</button>`
})
export class OutNeo {
  val = '-default-';
  out = output<string>();
}

@Component({
  selector: 'les2-tw',
  imports: [FormsModule],
  template: `<input  [(ngModel)]="tw" (ngModelChange)="changeVal()">`
})
export class TwoWayComponent {
  @Input() tw = '-default-';
  @Output() twChange = new EventEmitter;
  changeVal() {
    this.twChange.emit(this.tw);
  }
}

@Component({
  selector: 'tw-neo',
  template: `<fieldset>
  <legend>two way binding signal</legend>
  <button (click)="updateCount(-1)">-</button>
  <button (click)="updateCount(+1)">+</button>
  tw = {{tw()}}
  </fieldset>`,
})
export class TwNeo {
  tw = model(-55);
  updateCount(amount: number): void {
    this.tw.update(currentCount => currentCount + amount);
  }
}





//-----------------------------------------------------------------
@Component({
  // selector: 'app-les2-io-comp',
  imports: [FormsModule, InpComponent, InpNeo, InpSetter, OutComponent, OutNeo, TwoWayComponent, TwNeo],
  templateUrl: './les2-io-comp.html',
  styleUrl: './les2-io-comp.css'
})
export class Les2IoComp {
  parentValue = '-parentValue-';
  setParentValue(v: string) { this.parentValue = v }

  arr = ['item1', 'item2'];
  addItemToStart(item: string) { this.arr.unshift(item) };
  addItemToEnd(item: string) { this.arr.push(item) };

  count = 100;


}
