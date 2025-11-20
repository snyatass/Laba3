import readline from "readline";
import { EntityService } from "../BLL/EntityService.js";
import { Student } from "../Models/Student.js";

export class Menu {
  private rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  private service = new EntityService();

  async start(): Promise<void> {
    await this.service.load();
    this.showMenu();
  }

  private showMenu(): void {
    console.log("\n===== Меню студентів =====");
    console.log("1. Показати всіх студентів");
    console.log("2. Додати студента");
    console.log("3. Видалити студента");
    console.log("4. Підвищити всіх на наступний курс");
    console.log("5. Зберегти та вийти");
    this.rl.question("Вибір: ", async (answer) => {
      switch (answer.trim()) {
        case "1":
          this.showAll();
          break;
        case "2":
          await this.addStudent();
          break;
        case "3":
          await this.deleteStudent();
          break;
        case "4":
          this.promote();
          break;
        case "5":
          await this.exit();
          return;
        default:
          console.log("Невірний вибір.");
      }
      this.showMenu();
    });
  }

  private showAll(): void {
    const all = this.service.getAll();
    if (all.length === 0) console.log("Немає студентів.");
    else all.forEach((s) => console.log(s.info()));
  }

  private async addStudent(): Promise<void> {
    const student = await this.askStudentData();
    this.service.addStudent(student);
    console.log("Студента додано!");
  }

  private async askStudentData(): Promise<Student> {
    const ask = (q: string) => new Promise<string>(res => this.rl.question(q, res));
    const ticket = await ask("Номер квитка: ");
    const name = await ask("ПІБ: ");
    const year = parseInt(await ask("Рік народження: "));
    const group = await ask("Номер групи: ");
    const course = parseInt(await ask("Курс: "));
    return new Student(ticket, name, year, group, course);
  }

  private async deleteStudent(): Promise<void> {
    const ask = (q: string) => new Promise<string>(res => this.rl.question(q, res));
    const ticket = await ask("Введіть номер квитка для видалення: ");
    this.service.removeStudent(ticket);
    console.log("Студента видалено.");
  }

  private promote(): void {
    this.service.promoteAll();
    console.log("Усі студенти переведені на наступний курс.");
  }

  private async exit(): Promise<void> {
    await this.service.save();
    console.log("Дані збережено. Вихід...");
    this.rl.close();
  }
}

