import { Student } from "../Models/Student.js";
import { EntityContext } from "../DAL/EntityContext.js";

export class EntityService {
  private context = new EntityContext();
  private students: Student[] = [];

  async load(): Promise<void> {
    this.students = await this.context.loadData();
  }

  async save(): Promise<void> {
    await this.context.saveData(this.students);
  }

  getAll(): Student[] {
    return this.students;
  }

  addStudent(student: Student): void {
    this.students.push(student);
  }

  removeStudent(ticket: string): void {
    this.students = this.students.filter(s => s.ticketNumber !== ticket);
  }

  findStudent(ticket: string): Student | undefined {
    return this.students.find(s => s.ticketNumber === ticket);
  }

  promoteAll(): void {
    this.students.forEach(s => s.nextCourse());
  }
}
