import { Injectable } from '@angular/core';
import { User } from './models/user.model';
import { Lesson } from './models/lesson.model'; // הוסף את הייבוא של המודל Lesson
import { Observable, of } from 'rxjs'; // לייבוא Observable ו-of

@Injectable({
  providedIn: 'root'
})
export class LessonService {
  private lessons: Lesson[] = [
    {
      name: 'יוגה למתחילים',
      teacherName: 'שרה כהן',
      numberOfMeetings: 10,
      startDate: new Date('2024-05-20'),
      price: 250,
      day: 'ראשון',
      time: '18:00'
    },
    {
      name: 'פילאטיס מתקדם',
      teacherName: 'דוד לוי',
      numberOfMeetings: 8,
      startDate: new Date('2025-05-01'),
      price: 300,
      day: 'שלישי',
      time: '19:30'
    },
    {
      name: 'אימוץ קרדיו',
      teacherName: 'רותם מזרחי',
      numberOfMeetings: 12,
      startDate: new Date('2025-04-15'),
      price: 280,
      day: 'חמישי',
      time: '17:00'
    },
    // הוסף כאן שיעורים נוספים (תוכל להוסיף עוד נתונים)
    {
      name: 'קיקבוקסינג',
      teacherName: 'אבי מלכה',
      numberOfMeetings: 6,
      startDate: new Date('2025-06-10'),
      price: 320,
      day: 'שני',
      time: '20:00'
    },
    {
      name: 'זומבה אנרגטית',
      teacherName: 'לימור יוסף',
      numberOfMeetings: 10,
      startDate: new Date('2025-05-25'),
      price: 260,
      day: 'רביעי',
      time: '19:00'
    }
  ];

  constructor() { }

  getLessons(): Observable<Lesson[]> {
    // כאן תקרא ל-API אמיתי בעתיד
    return of(this.lessons);
  }
}