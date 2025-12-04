import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-parent1',
  templateUrl: './parent1.component.html',
  styleUrls: ['./parent1.component.scss']
})
export class Parent1Component implements OnInit {
  defaultShow ! : boolean;
  onRemove(){
    this.defaultShow = true
  }
  onHideModal(flag : boolean){
    this.defaultShow = flag
  }
  onRemoveModal(flag : boolean){
    if(flag){
      console.log('Make remove API call');
    }else{
      console.log("don't make remove API call");
      
    }
  }
  constructor() { }

  ngOnInit(): void {
  }

}
