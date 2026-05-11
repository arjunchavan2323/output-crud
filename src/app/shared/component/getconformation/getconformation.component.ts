import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-getconformation',
  templateUrl: './getconformation.component.html',
  styleUrls: ['./getconformation.component.scss']
})
export class GetconformationComponent implements OnInit {

  constructor(private _matdailogref : MatDialogRef <GetconformationComponent>) { }

  ngOnInit(): void {
  }


  onclick(flag:boolean){
    this._matdailogref.close(flag)
  }
 
 

}
