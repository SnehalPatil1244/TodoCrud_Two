import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ITodo } from '../../model/todo';
import { TodoService } from '../../services/todo.service';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {
isInEditMode  : boolean = false
edittodo !: ITodo
@ViewChild('TodoForm') TodoForm !: NgForm
  constructor(private todoservice : TodoService,
             private snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
    this.ontodopatchvalue()
  }
  ontodosubmit(){
    if(this.TodoForm.valid){
      let todoobj : ITodo = {
        ...this.TodoForm.value,todoid:Date.now().toString()
      }
      this.TodoForm.reset()
      this.todoservice.ontodosubmit(todoobj)
      .subscribe({
        next : data => this.snackbar.opensnackbar(data.msg),
        error : err => this.snackbar.opensnackbar(err.msg)
      })
    }
  }
  ontodopatchvalue(){
    this.todoservice.edittodosub$.subscribe({
      next : data =>{
        this.edittodo = data
        this.isInEditMode = true
        this.TodoForm.form.patchValue(data)
      }
    })
  }
  onUpdate(){
    if(this.TodoForm.valid){
      let updatedobj : ITodo = {
        ...this.TodoForm.value,todoid : this.edittodo.todoid
      }
      this.TodoForm.reset()
      this.isInEditMode = false
      this.todoservice.ontodoUpdate(updatedobj)
      .subscribe({
        next : data =>{
          this.snackbar.opensnackbar(data.msg)
        },
        error : err =>{
          this.snackbar.opensnackbar(err.msg)
        }
      })
    }
  }

}
