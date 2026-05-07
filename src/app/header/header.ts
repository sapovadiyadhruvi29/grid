import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  username = '';

  ngOnInit() {

    this.username = localStorage.getItem('username') || '';

  }
}
