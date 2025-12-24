import { Injectable } from '@angular/core';
import { Course } from './course.service';

@Injectable({
  providedIn: 'root'
})
export class RegistrationService {

  private registeredCourses: Course[] = [];

  getRegisteredCourses(): Course[] {
    return this.registeredCourses;
  }

  register(course: Course): void {
    if (!this.isRegistered(course)) {
      this.registeredCourses.push(course);
    }
  }

  drop(course: Course): void {
    this.registeredCourses =
      this.registeredCourses.filter(c => c.id !== course.id);
  }

  isRegistered(course: Course): boolean {
    return this.registeredCourses.some(c => c.id === course.id);
  }
}
