import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CourseService, Course } from '../../core/services/course.service';
import { CourseCardComponent } from '../../shared/components/course-card/course-card';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [CommonModule, CourseCardComponent],
  templateUrl: './catalog.html'
})
export class CatalogComponent implements OnInit {

  courses: Course[] = [];

  constructor(private courseService: CourseService) {}

  ngOnInit(): void {
    this.courses = this.courseService.getCourses();
  }
}
