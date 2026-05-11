import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { itodo } from '../todo-dashbord/model/model';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconformationComponent } from '../getconformation/getconformation.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
@Input() getTodos !: Array <itodo>
@Output()emitRemovetodo:EventEmitter <string>=new EventEmitter<string>()

@Output() emiteditTodo :EventEmitter <itodo>=new EventEmitter <itodo>()
  constructor(private _matdailg : MatDialog) { }

  ngOnInit(): void {
  }

  onremove(id:string){
      
      let config=new MatDialogConfig()
      config.width='1000 px',
      config.disableClose=true
    let newconfimat=  this._matdailg.open(GetconformationComponent)
    newconfimat.afterClosed()
    .subscribe(isconform => {
      if(isconform){
this.emitRemovetodo.emit(id)
      }
    })
  }


  oneditbtn(todo:itodo){
   
    this.emiteditTodo.emit(todo)
  }

}
