import { Injectable } from '@angular/core';

export interface Course {
  id: number;
  title: string;
  credits: number;
  prerequisite: string;
  time: string;
}

@Injectable({
  providedIn: 'root'
})
export class CourseService {

  private courses: Course[] = [
    {
      id: 1,
      title: 'Web Development Basics',
      credits: 4,
      prerequisite: 'None',
      time: 'Mon 10:00 - 12:00'
    },
    {
      id: 2,
      title: 'Advanced Angular',
      credits: 3,
      prerequisite: 'Web Development Basics',
      time: 'Mon 11:00 - 13:00'
    }
  ];

  getCourses(): Course[] {
    return this.courses;
  }
}
