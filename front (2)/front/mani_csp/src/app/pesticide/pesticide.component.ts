import { NgModel } from '@angular/forms';

import { Component } from '@angular/core';
import { UserService } from '../user.service';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pesticide',
  
 
  templateUrl: './pesticide.component.html',
  styleUrl: './pesticide.component.css'
})
export class PesticideComponent {


  pesticide: string = '';
  target_pest_group: string = '';
  message: string = '';
  messageClass: string = '';

  constructor(private http: HttpClient, private router: Router) {}

  login() {
    this.http.post<any>('http://localhost:8081/user/pesticide', { pesticide: this.pesticide, target_pest_group: this.target_pest_group }).subscribe(
      response => {
        this.message = `Pesticide , Added successfully!`;
        this.messageClass = 'success';
        
        setTimeout(() => {
          this.router.navigate(['/pesticide']); 
        }, 2000);
      },
      error => {
        this.message = 'Incorrect pesticide or target pest group.';
        this.messageClass = 'error';
      }
    );
  }
}
