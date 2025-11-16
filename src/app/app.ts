import { Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('reactive-forms');
  name=new FormControl();
  password=new FormControl();

  displayEvent(){
    console.log(this.name.value,this.password.value);
  }
  setValues(){
    this.name.setValue('admin');
    this.password.setValue('admin123');
  }
}
