 import { Component, Input } from '@angular/core';
 import { Lesson } from '../models/lesson.model';
import { NgIf , DatePipe} from '@angular/common';

 @Component({
   selector: 'app-lesson-details',
   imports: [NgIf,DatePipe], 
   templateUrl: './lesson-details.component.html',
   styleUrl: './lesson-details.component.css'
 })
 export class LessonDetailsComponent {
   @Input() lesson: Lesson | undefined;
 }