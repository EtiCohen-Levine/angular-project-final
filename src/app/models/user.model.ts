export interface User {
  username: string;
  userpassword: string;
  role: 'teacher' | 'secretary' | 'registrant'; // הוסף 'registrant'
  identityNumber?: string; // הוסף מאפיין אופציונלי למספר זהות
}