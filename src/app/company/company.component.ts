import { Component, OnInit } from '@angular/core';
import { CompanyService } from '../company.service';

@Component({
  selector: 'app-company',
  standalone: true,
  imports: [],
  templateUrl: './company.component.html',
  styleUrl: './company.component.css'
})
export class CompanyComponent implements OnInit {

  constructor(private companyService: CompanyService) {}
  companyName: any = '';

  ngOnInit(): void {
    this.getCompanyName();
  }

  getCompanyName(): void {
    this.companyService.getCompanyName().subscribe({
      next: (data) => this.companyName = data,      
      error: (err) => console.error('Error while fetching Company:', err)
    })
  }
}
