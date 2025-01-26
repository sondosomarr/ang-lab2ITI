import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
// import { RouterOutlet } from '@angular/router';
import { SearchSectionComponent } from './search-section/search-section.component';

@Component({
  selector: 'app-root',
  imports: [SearchSectionComponent , FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
  
})
export class AppComponent {
  title = 'UsersList';
}
