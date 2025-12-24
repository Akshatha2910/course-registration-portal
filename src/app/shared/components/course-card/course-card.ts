import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Course } from '../../../core/services/course.service';
import { RegistrationService } from '../../../core/services/registration.service';

@Component({
  selector: 'app-course-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './course-card.html',
  styleUrls: ['./course-card.css']
})
export class CourseCardComponent {
  @Input() course!: Course;

  constructor(private regService: RegistrationService) {}

  register(): void {
    this.regService.register(this.course);
  }

  drop(): void {
    this.regService.drop(this.course);
  }

  isRegistered(): boolean {
    return this.regService.isRegistered(this.course);
  }
}
