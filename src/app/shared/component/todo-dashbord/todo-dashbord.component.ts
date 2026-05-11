import { Component, OnInit } from '@angular/core';
import { itodo } from './model/model';
import { snackbarservice } from '../services/snackbar.service';

@Component({
  selector: 'app-todo-dashbord',
  templateUrl: './todo-dashbord.component.html',
  styleUrls: ['./todo-dashbord.component.scss']
})
export class TodoDashbordComponent implements OnInit {
  edittodoobj !:itodo
TodoArr:Array<itodo>=[
  {
    TodoItem:'Angular',
    TodoId:'11',
    iscomplet:true
  },

   {
    TodoItem:'Typescript',
    TodoId:'115',
    iscomplet:true
  },

   {
    TodoItem:'Javascript',
    TodoId:'131',
    iscomplet:false
  },
]
  constructor(private _snackbar : snackbarservice) { }

  ngOnInit(): void {
  }

  onemitevnt(todo:itodo){
    this.TodoArr.push(todo)
    this._snackbar.opensnackbar(`Todo is Added Succefully ${todo.TodoItem}`)
  }

  onremovetodo(id:string){
    let getIndex=this.TodoArr.findIndex(t => (t.TodoId===id))
  let gettodo=  this.TodoArr.splice(getIndex, 1)
  this._snackbar.opensnackbar(`Todo is the Removed ${gettodo[0].TodoItem}`)
  }

oneditcall(edittodo:itodo){
this.edittodoobj=edittodo

}


onupdatet(updatetodo:itodo){
  let getIndexup=this.TodoArr.findIndex(t => (t.TodoId ===updatetodo.TodoId))

  this.TodoArr[getIndexup]=updatetodo

  // console.log(updatetodo);
  
}
}
