import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-child1',
  templateUrl: './child1.component.html',
  styleUrls: ['./child1.component.scss']
})
export class Child1Component implements OnInit {
  @Input() show : boolean = false
  @Output() onHide : EventEmitter<boolean>=new EventEmitter()
  @Output() onRemove : EventEmitter<boolean>=new EventEmitter()
  onHideModal(flag : boolean){
    this.show = false;
    this.onHide.emit(flag)
    this.onRemove.emit(flag)
  }
  constructor() { }

  ngOnInit(): void {
  }

}
