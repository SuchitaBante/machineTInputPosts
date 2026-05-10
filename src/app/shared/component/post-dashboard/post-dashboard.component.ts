import { Component, OnInit } from '@angular/core';
import { Ipost } from '../../model/Iposts';
import { postsData } from '../../consts/posts';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit{ 
  getpostsdata:Array<Ipost>=[];
constructor(){

}
  ngOnInit(): void {
   this.getpostsdata=postsData;
  }
}
