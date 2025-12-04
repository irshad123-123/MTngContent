import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-parent',
  templateUrl: './parent.component.html',
  styleUrls: ['./parent.component.scss']
})
export class ParentComponent implements OnInit {
  postArr :any = []
  post_URL : string = `https://jsonplaceholder.typicode.com/posts`
  constructor(private _http : HttpClient) { }

  ngOnInit(): void {
    this._http.get(this.post_URL)
      .subscribe((res)=>{
        console.log(res);
        this.postArr = res
      })
  }

}
