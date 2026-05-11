import { Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { itodo } from '../todo-dashbord/model/model';
import { uiidservice } from '../services/uiid.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit, OnChanges {
@Input()getedit ! :itodo

iseditMode : boolean =false

@ViewChild('TodoItem') TodoItem !:ElementRef

@ViewChild('iscomplet') iscomplet !:ElementRef


@Output() emitTodoadd :EventEmitter <itodo>=new EventEmitter<itodo>()

@Output() emitupdatetodo :EventEmitter <itodo>=new EventEmitter <itodo>()
  constructor(private _uuid :uiidservice) { }
  ngOnChanges(changes: SimpleChanges): void {
   if(changes['getedit'].currentValue){
     this.iseditMode=true
     this.TodoItem.nativeElement.value=this.getedit.TodoItem,
     this.iscomplet.nativeElement.value=this.getedit.iscomplet
    
     

   }
  }

  ngOnInit(): void {
    console.log(this.getedit);
    
  }

  todoadd(){
   if(this.TodoItem.nativeElement.value.length >0 && this.iscomplet.nativeElement.value.length >0){
     let new_todo:itodo={
      TodoItem:this.TodoItem.nativeElement.value,
      iscomplet:this.iscomplet.nativeElement.value==='true' ? true :false,
      TodoId:this._uuid.uiidfun()
    }
    this.emitTodoadd.emit(new_todo)
   this.TodoItem.nativeElement.value=''
     this.iscomplet.nativeElement.value==='true'
   }
  }

  todoupdate(){
    let update_todo1:itodo={
      TodoItem:this.TodoItem.nativeElement.value,
      TodoId:this.getedit.TodoId,
      iscomplet:this.iscomplet.nativeElement.value

    }
    this.emitupdatetodo.emit(update_todo1)
    this.iseditMode=false
    this.TodoItem.nativeElement.value=''
    this.iscomplet.nativeElement.value='true'
 
  }

}
