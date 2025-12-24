import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RegistrationService } from '../../core/services/registration.service';
import { Course } from '../../core/services/course.service';
import { CourseCardComponent } from '../../shared/components/course-card/course-card';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, CourseCardComponent],
  templateUrl: './register.html'
})
export class RegisterComponent implements OnInit {

  registeredCourses: Course[] = [];

  constructor(private regService: RegistrationService) {}

  ngOnInit(): void {
    this.registeredCourses = this.regService.getRegisteredCourses();
  }
}
