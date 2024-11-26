import { Component, OnInit} from '@angular/core';
import { DatabaseService } from 'src/app/database.service';

@Component({
  selector: 'app-blogs',
  templateUrl: './blogs.component.html',
  styleUrls: ['./blogs.component.css']
})
export class BlogsComponent implements OnInit {
  pageTitle = 'Blogs';
  blogs: any [] = [];

  constructor(private DatabaseService: DatabaseService) {}

  ngOnInit(): void {
    this.DatabaseService.getblogs().subscribe(data => {
      this.blogs = data;
    });
  }

}
