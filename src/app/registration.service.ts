import { Injectable } from '@angular/core';
import { Registration } from './models/registration.model';
import { Observable, of } from 'rxjs';
import { AuthService } from './auth.service'; // ייבוא שירות האימות

@Injectable({
  providedIn: 'root'
})
export class RegistrationService {
  private registrations: Registration[] = [
    { fullName: 'אבי כהן', phoneNumber: '050-1234567', identityNumber: '123456789', lesson: 'יוגה למתחילים', price: 250, registrationDate: new Date('2025-05-10'), isPaid: true },
    { fullName: 'שרה לוי', phoneNumber: '052-9876543', identityNumber: '987654321', lesson: 'פילאטיס מתקדם', price: 300, registrationDate: new Date('2025-05-12'), isPaid: false },
    { fullName: 'דוד מזרחי', phoneNumber: '054-1122334', identityNumber: '112233445', lesson: 'יוגה למתחילים', price: 250, registrationDate: new Date('2025-05-13'), isPaid: true },
    { fullName: 'רחל יוסף', phoneNumber: '053-5556667', identityNumber: '555666778', lesson: 'קיקבוקסינג', price: 320, registrationDate: new Date('2025-05-05'), isPaid: true },
    { fullName: 'משה גולד', phoneNumber: '058-2233445', identityNumber: '223344556', lesson: 'זומבה אנרגטית', price: 260, registrationDate: new Date('2025-05-08'), isPaid: false },
    { fullName: 'אורית ברק', phoneNumber: '057-3344556', identityNumber: '334455667', lesson: 'יוגה למתחילים', price: 250, registrationDate: new Date('2025-05-11'), isPaid: true },
    { fullName: 'איתן רוזן', phoneNumber: '059-4455667', identityNumber: '445566778', lesson: 'פילאטיס מתקדם', price: 300, registrationDate: new Date('2025-05-14'), isPaid: false },
    { fullName: 'מאיה לוי', phoneNumber: '056-5566778', identityNumber: '556677889', lesson: 'יוגה למתחילים', price: 250, registrationDate: new Date('2025-05-15'), isPaid: true },
    { fullName: 'אורי כהן', phoneNumber: '055-6677889', identityNumber: '667788990', lesson: 'קיקבוקסינג', price: 320, registrationDate: new Date('2025-05-16'), isPaid: true },
    { fullName: 'תמר ישראלי', phoneNumber: '054-7788990', identityNumber: '778899001', lesson: 'זומבה אנרגטית', price: 260, registrationDate: new Date('2025-05-17'), isPaid: false }
  ];

  constructor(private authService: AuthService) { } // הזרק את AuthService

  getRegistrations(): Observable<Registration[]> {
    const currentUserRole = this.authService.getCurrentUserRole();
    const currentUserIdNumber = this.authService.getCurrentUserIdentityNumber();

    if (currentUserRole === 'registrant' && currentUserIdNumber) {
      // אם המשתמש הוא "נרשם", החזר רק את הרישומים התואמים למספר הזהות שלו
      const filteredRegistrations = this.registrations.filter(
        reg => reg.identityNumber === currentUserIdNumber
      );
      console.log('Filtered registrations for registrant:', filteredRegistrations);
      return of(filteredRegistrations);
    } else {
      // עבור מורים ומזכירים (או אם אין משתמש מחובר / מס' זהות לא נמצא), החזר את כל הרישומים
      console.log('Returning all registrations for:', currentUserRole);
      return of(this.registrations);
    }
  }

  getLessons(): Observable<string[]> {
    const uniqueLessons = [...new Set(this.registrations.map(reg => reg.lesson))];
    return of(uniqueLessons);
  }
}