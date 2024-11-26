import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DatabaseService } from 'src/app/database.service';


@Component({
  selector: 'app-blog-details',
  templateUrl: './blog-details.component.html',
  styleUrls: ['./blog-details.component.css']
})
export class BlogDetailsComponent implements OnInit{

  blogs: any;

  blog: any [] = [];
  
  blogId: number | undefined;

  constructor(private route: ActivatedRoute, private DatabaseService: DatabaseService){}
  ngOnInit(): void {
  
    const blogIdParam = this.route.snapshot.paramMap.get('id');
    const blogId = blogIdParam ? blogIdParam.trim() : '';
    
    this.DatabaseService.getblogs().subscribe((data) => {
      this.blogs = data.find((blog: { id: string }) => blog.id === blogId) || null;
    });

    this.DatabaseService.getblogs().subscribe(data => {
      this.blog = data;
    });
    this.route.params.subscribe(params => {
      this.blogId = +params['id'];  // '+' converts string 'id' to a number
    });

  }
  truncateTitle(title: string, wordsToShow: number): string {
    const words = title.split(' ');
    const truncatedWords = words.slice(0, wordsToShow).join(' ');
    return truncatedWords.length < title.length ? truncatedWords + '...' : truncatedWords;
  }

}
