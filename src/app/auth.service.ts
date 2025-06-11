import { Injectable } from '@angular/core';
import { User } from './models/user.model';
import { BehaviorSubject, Observable } from 'rxjs'; // ייבוא BehaviorSubject ו-Observable

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  users: User[] = [ 
    { username: 'eti', userpassword: '327867230', role: 'teacher' },
    { username: 'dani', userpassword: '1234', role: 'teacher' },
    { username: 'michal', userpassword: '1211' , role: 'teacher' },
    { username: 'mohammed', userpassword: '1234' , role: 'teacher' },
    { username: 'avram', userpassword: '0987', role:'registrant' },
    { username: 'yosef', userpassword: '6574', role:'registrant' },
    { username: 'avital', userpassword: '1344' , role:'registrant' },
    { username: 'mayer', userpassword: '1422', role:'registrant' },
    // ודאי שמשתמשי הנרשם קיימים עם identityNumber התואם לנתוני הרישומים
    { username: 'registrant1', userpassword: 'pass', role: 'registrant', identityNumber: '112233445' }, // דוד מזרחי
    { username: 'registrant2', userpassword: 'pass2', role: 'registrant', identityNumber: '987654321' } // שרה לוי
  ];

  // BehaviorSubject ישמור את המשתמש המחובר ויאפשר לקומפוננטות להירשם לשינויים
  // נשמור את המשתמש ב-localStorage כדי לשמור על המצב גם אחרי רענון דף
  private _currentUser = new BehaviorSubject<User | null>(null);
  currentUser$: Observable<User | null> = this._currentUser.asObservable();

  constructor() {
    // טען את המשתמש מ-localStorage כאשר השירות מופעל (לדוגמה, ברענון דף)
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        this._currentUser.next(user);
        console.log('AuthService: Loaded user from localStorage:', user);
      } catch (e) {
        console.error('AuthService: Error parsing user from localStorage', e);
        localStorage.removeItem('currentUser'); // נקה אם יש שגיאה
      }
    }
  }

  login(username: string, password: string): User | undefined { 
    const user = this.users.find(u => u.username === username && u.userpassword === password);
    if (user) {
      this._currentUser.next(user); // שמור את המשתמש המחובר ב-BehaviorSubject
      localStorage.setItem('currentUser', JSON.stringify(user)); // שמור גם ב-localStorage
      console.log('AuthService: User logged in and set:', this._currentUser.value); // לוג לאימות
    } else {
      this._currentUser.next(null); // נקה את המשתמש אם הלוגין נכשל
      localStorage.removeItem('currentUser'); // נקה מ-localStorage
      console.log('AuthService: Login failed or user not found.'); // לוג לכישלון
    }
    return user;
  }

  logout(): void {
    this._currentUser.next(null); // נקה את המשתמש המחובר מ-BehaviorSubject
    localStorage.removeItem('currentUser'); // נקה מ-localStorage
    console.log('AuthService: User logged out.'); // לוג להתנתקות
  }

  // פונקציה שתחזיר את תפקיד המשתמש המחובר (עם טיפוס בטוח)
  getCurrentUserRole(): 'teacher' | 'secretary' | 'registrant' | undefined {
    return this._currentUser.value?.role; // הוסר ה-as cast המיותר, סוג הטיפוס כבר מוגדר ב-BehaviorSubject
  }

  // פונקציה שתחזיר את מספר הזהות של הנרשם המחובר (אם הוא נרשם)
  getCurrentUserIdentityNumber(): string | undefined {
    return this._currentUser.value?.identityNumber;
  }
}