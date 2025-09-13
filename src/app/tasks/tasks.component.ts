import { Component, Input } from '@angular/core';
import { TaskComponent } from './task/task.component';
import { AddTaskComponent } from './add-task/add-task.component';
import { NewTask } from './task/task.model';
import { TaskService } from './task.service';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [TaskComponent, AddTaskComponent],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css'
})
export class TasksComponent {
  @Input({required:true}) userId !: string;
  @Input({required:true}) name !: string;
  isAddingTask = false;

  constructor(private taskService : TaskService){}


get selectedUserTask(){
  return this.taskService.getUserTask(this.userId);
}

onCompleteTasks(id : string){
  this.taskService.removeTask(id);
}

onAddingTask(){
  this.isAddingTask = true;
}

onCloseAddingTask(){
  this.isAddingTask = false;
}

}
