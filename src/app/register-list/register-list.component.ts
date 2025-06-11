import { Component, OnInit } from '@angular/core';
import { Registration } from '../models/registration.model';
import { RegistrationService } from '../registration.service';
import { AgGridModule } from 'ag-grid-angular';
import { ColDef, ValueFormatterParams, ICellRendererParams } from 'ag-grid-community'; // ייבוא 
//import 'ag-grid-community/styles/ag-grid.css';
//import 'ag-grid-community/styles/ag-theme-alpine.css';
import { FormsModule } from '@angular/forms';
import { NgIf, DatePipe ,NgFor} from '@angular/common'; 


@Component({
  selector: 'app-register-list',
  standalone: true,
  imports: [AgGridModule, FormsModule,NgIf, DatePipe,NgFor],
  templateUrl: './register-list.component.html',
  styleUrl: './register-list.component.css'
})
export class RegisterListComponent implements OnInit {
  registrations: Registration[] = [];
  columnDefs: ColDef[] = [
    { field: 'fullName', headerName: 'שם מלא' },
    { field: 'phoneNumber', headerName: 'טלפון' },
    { field: 'identityNumber', headerName: 'מספר זהות' },
    { field: 'lesson', headerName: 'שיעור', filter: 'agTextColumnFilter' }, // הוספת פילטר טקסט
    { field: 'price', headerName: 'מחיר', valueFormatter: (params: ValueFormatterParams) => params.value + ' ₪' },
    { field: 'registrationDate', headerName: 'תאריך רישום', valueFormatter: (params: ValueFormatterParams) => new Date(params.value).toLocaleDateString() },
    { field: 'isPaid', headerName: 'שולם', valueFormatter: (params: ValueFormatterParams) => params.value ? 'כן' : 'לא' },
    {
      headerName: 'פרטים',
      cellRenderer: (params: ICellRendererParams) => { // הוספת הטיפוס ICellRendererParams
        const button = document.createElement('button');
        button.textContent = 'פרטים';
        button.addEventListener('click', () => this.showDetails(params.data));
        return button;
      },
      sortable: false,
      filter: false
    }
  ];
  rowData: Registration[] = [];
  selectedLesson: string = '';
  lessons: string[] = [];
  showDetailsModal: boolean = false;
  selectedRegistrant: Registration | null = null;

  constructor(private registrationService: RegistrationService) { }

  ngOnInit(): void {
    this.registrationService.getRegistrations().subscribe(regs => {
      this.registrations = regs;
      this.rowData = regs;
      console.log('נתוני נרשמים שהתקבלו:', regs); // תוודאי שהשורה הזו קיימת

    });
    this.registrationService.getLessons().subscribe(lessons => {
      this.lessons = lessons;
    });
  }

  filterByLesson(): void {
    this.rowData = this.selectedLesson
      ? this.registrations.filter(reg => reg.lesson === this.selectedLesson)
      : this.registrations;
  }

  showDetails(registrant: Registration): void {
    this.selectedRegistrant = registrant;
    this.showDetailsModal = true;
  }

  closeDetailsModal(): void {
    this.showDetailsModal = false;
    this.selectedRegistrant = null;
  }
}