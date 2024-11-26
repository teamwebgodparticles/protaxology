import { Component, OnInit} from '@angular/core';
import { DatabaseService } from 'src/app/database.service';
import { DomSanitizer, SafeHtml, SafeResourceUrl } from '@angular/platform-browser';


declare var $: any;

@Component({
  selector: 'app-teams',
  templateUrl: './teams.component.html',
  styleUrls: ['./teams.component.css']
})
export class TeamsComponent implements OnInit{

  pageTitle = 'Dream Team Protaxology';

  teams: any [] = [];

  constructor(private DatabaseService: DatabaseService, private sanitizer: DomSanitizer) {}

  ngOnInit(): void {
    this.DatabaseService.getteam().subscribe(data => {
      this.teams = data;
    });
  }
  getSafeUrl(url: string): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

}
