import { Component, OnInit } from '@angular/core';
import { DatabaseService } from 'src/app/database.service';

@Component({
  selector: 'app-careers',
  templateUrl: './careers.component.html',
  styleUrls: ['./careers.component.css']
})
export class CareersComponent implements OnInit {

  pageTitle = 'Careers Protaxology';

  careers: any[] = [];
  filteredCareers: any[] = [];

  constructor(private databaseService: DatabaseService) {}

  ngOnInit(): void {
    this.databaseService.getcareers().subscribe(data => {
      console.log('Received data:', data);  // Log the data received from the service
      this.careers = data;  // Assign the data to careers
      this.filteredCareers = this.careers.filter(item => item.status == '1');
      console.log('Filtered Careers:', this.filteredCareers);  // Log the filtered data
    });
  }
  }
