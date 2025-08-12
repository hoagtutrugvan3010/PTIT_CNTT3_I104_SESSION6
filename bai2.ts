// Abstract class Job
abstract class Job {
  constructor(public type: string) {}

  // In ra loại công việc
  printType(): void {
    console.log(`Loại công việc: ${this.type}`);
  }

  // Phương thức trừu tượng tính lương
  abstract calculateSalary(): number;
}

// Lớp FulltimeJob kế thừa Job
class FulltimeJob extends Job {
  constructor() {
    super("Fulltime");
  }

  calculateSalary(): number {
    return 10000000; // 10 triệu
  }
}

// Lớp ParttimeJob kế thừa Job
class ParttimeJob extends Job {
  constructor(public workingHour: number) {
    super("Parttime");
  }

  calculateSalary(): number {
    return 30000 * this.workingHour;
  }
}

// --------- Demo ----------
const fulltime = new FulltimeJob();
fulltime.printType();
console.log(`Lương: ${fulltime.calculateSalary().toLocaleString()} VND`);

const parttime = new ParttimeJob(80); // ví dụ làm 80 giờ
parttime.printType();
console.log(`Lương: ${parttime.calculateSalary().toLocaleString()} VND`);