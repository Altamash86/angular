import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { OutletContext } from '@angular/router';
import { NewTask } from '../task/task.model';
import { Title } from '@angular/platform-browser';
import { TaskService } from '../task.service';

@Component({
  selector: 'app-add-task',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-task.component.html',
  styleUrl: './add-task.component.css'
})
export class AddTaskComponent {
@Input({required : true}) userId !: string;
@Output() close = new EventEmitter<void>();

enteredTitle = '';
enteredSummary = '';
enteredDueDate = '';

private taskService = inject(TaskService);

onCancle(){
  this.close.emit();
}

onAddingTask(){
  this.taskService.addTask({
    title : this.enteredTitle,
    summary : this.enteredSummary,
    dueDate : this.enteredDueDate,
  }, this.userId);
  this.close.emit();
}
}
