import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { OwlOptions } from 'ngx-owl-carousel-o';
import { DomSanitizer } from '@angular/platform-browser';
import { DatabaseService } from 'src/app/database.service';

declare var $: any;


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  teams: any[] = [];
  client: any[] = [];
  testimonials: any[] = [];
  corevalue: any[] = [];
  why: any[] = [
    { icon: '4.png', title: 'A team of passionate & agile leaders' },
    { icon: '5.png', title: 'Seasoned Specialists, each honed in our expertise' },
    { icon: '6.png', title: 'Driven by consistent commitment & support' },
    { icon: '7.png', title: 'Industry Versatility' },
    { icon: '8.png', title: 'Master Key for Tax, Infosec & Risk consultation' },
  ];

  owlCarouselOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: true,
    dots: true,
    navSpeed: 1500,
    navText: ['', ''],
    responsive: {
      0: {
        items: 2
      },
      400: {
        items: 2
      },
      740: {
        items: 5
      },
      940: {
        items: 4
      }
    },
    nav: false,
    autoplay: true,
    autoplayTimeout: 1000

  }

  owltestiOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: true,
    dots: true,
    navSpeed: 500,
    navText: ['', ''],
    responsive: {
      0: {
        items: 2
      },
      400: {
        items: 2
      },
      740: {
        items: 3
      },
      940: {
        items: 3
      }
    },
    nav: false,
    autoplay: true,
    autoplayTimeout: 7000

  }

  constructor(private DatabaseService: DatabaseService, private sanitizer: DomSanitizer, private cdr: ChangeDetectorRef) {
  }
  ngOnInit(): void {
    this.DatabaseService.getclients().subscribe(data => {
      this.client = data;
      this.cdr.detectChanges();
    });
    this.DatabaseService.gettestimonials().subscribe(data => {
      this.testimonials = data;
      this.cdr.detectChanges();

    });
    this.DatabaseService.getcorevalue().subscribe(data => {
      this.corevalue = data.sort((a, b) => b.id - a.id);
    });
    this.DatabaseService.getteam().subscribe(data => {
      this.teams = data;
    });

  }
}
