import { Component, OnInit } from '@angular/core';
import { Lesson } from '../models/lesson.model';
import { LessonService } from '../lesson.service';
import { AgGridModule } from 'ag-grid-angular';
import { ColDef, ValueFormatterParams, RowClassParams, RowStyle } from 'ag-grid-community'; // ייבוא הטיפוסים
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import {  NgFor } from '@angular/common';
import { LessonDetailsComponent } from '../lesson-details/lesson-details.component';

@Component({
  selector: 'app-lesson-list',
  standalone: true,
  imports: [AgGridModule, NgFor, LessonDetailsComponent],
  templateUrl: './lesson-list.component.html',
  styleUrl: './lesson-list.component.css'
})
export class LessonsListComponent implements OnInit {
  lessons: Lesson[] = [];
  columnDefs: ColDef[] = [
    { field: 'name', headerName: 'שם השיעור' },
    { field: 'teacherName', headerName: 'שם המורה' },
    { field: 'numberOfMeetings', headerName: 'מספר מפגשים' },
    { field: 'startDate', headerName: 'תאריך התחלה', valueFormatter: (params: ValueFormatterParams) => new Date(params.value).toLocaleDateString() },
    { field: 'price', headerName: 'מחיר', valueFormatter: (params: ValueFormatterParams) => params.value + ' ₪' },
    { field: 'day', headerName: 'יום' },
    { field: 'time', headerName: 'שעה' }
  ];
  rowData: Lesson[] = [];
  today: Date = new Date();

  constructor(private lessonService: LessonService) { }

  ngOnInit(): void {
    this.lessonService.getLessons().subscribe(lessons => {
      this.lessons = lessons;
      this.rowData = lessons;
    });
  }

  isLessonStarted(startDate: Date): boolean {
    return startDate <= this.today;
  }

  getRowStyle = (params: RowClassParams): RowStyle | undefined => { // שינוי הטיפוסים
    if (new Date(params.data.startDate) <= this.today) {
      return { 'font-weight': 'bold', 'background-color': '#f0f8ff' };
    }
    return undefined; 
  };
}