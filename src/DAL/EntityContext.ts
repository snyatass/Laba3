import { promises as fs } from "fs";
import { Student } from "../Models/Student.js";

export class EntityContext {
  private filePath = "./data/students.json";

  async saveData(students: Student[]): Promise<void> {
    const json = JSON.stringify(students, null, 2);
    await fs.writeFile(this.filePath, json, "utf-8");
  }

  async loadData(): Promise<Student[]> {
    try {
      const data = await fs.readFile(this.filePath, "utf-8");
      const parsed = JSON.parse(data);
      return parsed.map(
        (s: any) =>
          new Student(s.ticketNumber, s.fullName, s.birthYear, s.groupNumber, s.course)
      );
    } catch {
      return [];
    }
  }
}
