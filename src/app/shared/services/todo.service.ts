import { Injectable } from '@angular/core';
import { ITodo, ITodores } from '../model/todo';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
    edittodosub$ : Subject<ITodo> = new Subject<ITodo>()
TodoArr : Array<ITodo> = [
        {
            todoid: '1',
            title: "delectus aut autem facilis et officia qui",
            completed: false
        },
        {
            todoid: '2',
            title: "quis ut nam facilis et officia qui",
            completed: true
        },
        {
            todoid: '3',
            title: "fugiat veniam minus facilis et officia qui  ",
            completed: false
        },
        {
            todoid: '4',
            title: "et porro tempora facilis et officia qui",
            completed: true
        },
        {
            todoid: '5',
            title: "laboriosam mollitia et enim quasi adipisci quia provident illum",
            completed: false
        },
        {
            todoid: '6',
            title: "qui ullam ratione quibusdam voluptatem quia omnis",
            completed: true
        }
    ]
  constructor() { }

  fetchtodo():Observable<ITodo[]>{
    return of(this.TodoArr)
  }

  ontodosubmit(todoobj : ITodo) : Observable<ITodores>{
    this.TodoArr.push(todoobj)
    return of({
        msg : `The New Todo Item Is ${todoobj.todoid} Added Successfully !!!` ,
        data : todoobj
    })
  }

  onRemove(todoid : string) : Observable<ITodores>{
    let getindex = this.TodoArr.findIndex(s => s.todoid === todoid)
     let removeid = this.TodoArr.splice(getindex,1)
    return of ({
        msg : `The Todo Item Is Removed Successfully !!!`,
        data : removeid[0]
    })
  }

  ontodoUpdate(updatedobj : ITodo) : Observable<ITodores>{
    let getindex = this.TodoArr.findIndex(s => s.todoid === updatedobj.todoid)
    this.TodoArr[getindex] =updatedobj
    return of({
        msg : `The Todo Item Is ${updatedobj.todoid} Updated Successfully !!`,
        data : updatedobj
    })
  }
  
}
