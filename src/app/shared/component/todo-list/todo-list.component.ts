import { Component, OnInit } from '@angular/core';
import { TodoService } from '../../services/todo.service';
import { ITodo } from '../../model/todo';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmationComponent } from '../get-confirmation/get-confirmation.component';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
TodoArr !:Array<ITodo>
  constructor(private todoservice : TodoService,
              private matdialog : MatDialog,
              private snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
    this.todoservice.fetchtodo()
    .subscribe({
      next : data => this.TodoArr = data
    })
  }

  onRemovetodo(todoid : string){
    let config = new MatDialogConfig()
    config.width = '300px'
    config.disableClose = true
    config.data = `Are You Sure ? You Want To Remove This ID ${todoid}`

    let matref = this.matdialog.open(GetConfirmationComponent,config)
    matref.afterClosed()
    .subscribe(res =>{
      if(res){
        this.todoservice.onRemove(todoid)
        .subscribe({
          next : res => {
            this.snackbar.opensnackbar(res.msg) 
          },
          error : err =>{
            this.snackbar.opensnackbar(err.msg)
          }
        })
      }
    })
  }
onEdit(todo : ITodo){
  this.todoservice.edittodosub$.next(todo)
}
  trackByFun(index : number, todo : ITodo){
    return todo.todoid
  }

}
