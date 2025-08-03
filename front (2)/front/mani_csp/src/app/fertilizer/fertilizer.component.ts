import { Component } from '@angular/core';
import { UserService } from '../user.service';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { NgModel } from '@angular/forms';




@Component({
  selector: 'app-fertilizer',
  templateUrl: './fertilizer.component.html',
  styleUrls: ['./fertilizer.component.css']
})
export class FertilizerComponent  {
  name_of_fertilizer: string = '';
  nitrozen_content: string = '';
  potassium_content: string = '';
  phosphorus_content:string='';
  name_of_crops_used:string='';
  message: string='' ;
  messageClass: string='' ;

  constructor(private http: HttpClient, private router: Router) {}

  register() {
    
    
    this.http.post<any>('http://localhost:8081/user/fertilizer', {
      name_of_fertilizer: this.name_of_fertilizer,
      nitrozen_content: this.nitrozen_content,
      potassium_content: this.potassium_content,
      phosphorus_content:this.phosphorus_content,
      name_of_crops_used:this.name_of_crops_used
    }).subscribe(
      response => {
        // Handle successful registration
        
        this.message = 'data successfully added!';
        this.messageClass = 'success';
        
        // Clear input fields
        this.name_of_fertilizer = '';
        this.nitrozen_content = '';
        this.potassium_content = '';
        this.phosphorus_content ='';
        this.name_of_crops_used='';
        
        // Navigate to login page after 2 seconds
        setTimeout(() => {
          this.router.navigate(['/pesticide']);
        }, 2000);
      },
      error => {
        // Handle error
        if (error.status === 400 && error.error.message === 'Username already taken') {
          this.message = 'Username already taken. Please choose a different username.';
        } else {
          this.message = 'Data Successfully added';
        }
        this.messageClass = 'error';
      }
    );
   
      // Your registration logic here
      // This is just an example, you need to handle form data and call your API.
      
  }
  
}