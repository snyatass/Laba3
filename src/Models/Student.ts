export class Student {
  constructor(
    public ticketNumber: string,
    public fullName: string,
    public birthYear: number,
    public groupNumber: string,
    public course: number = 1
  ) {}

  nextCourse(): void {
    this.course++;
  }

  getAge(): number {
    const currentYear = new Date().getFullYear();
    return currentYear - this.birthYear;
  }

  info(): string {
    return `Студент: ${this.fullName}, ${this.birthYear} р.н., група ${this.groupNumber}, курс ${this.course}, квиток ${this.ticketNumber}`;
  }
}
