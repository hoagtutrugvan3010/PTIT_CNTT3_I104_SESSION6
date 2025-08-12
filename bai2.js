var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
// Abstract class Job
var Job = /** @class */ (function () {
    function Job(type) {
        this.type = type;
    }
    // In ra loại công việc
    Job.prototype.printType = function () {
        console.log("Lo\u1EA1i c\u00F4ng vi\u1EC7c: ".concat(this.type));
    };
    return Job;
}());
// Lớp FulltimeJob kế thừa Job
var FulltimeJob = /** @class */ (function (_super) {
    __extends(FulltimeJob, _super);
    function FulltimeJob() {
        return _super.call(this, "Fulltime") || this;
    }
    FulltimeJob.prototype.calculateSalary = function () {
        return 10000000; // 10 triệu
    };
    return FulltimeJob;
}(Job));
// Lớp ParttimeJob kế thừa Job
var ParttimeJob = /** @class */ (function (_super) {
    __extends(ParttimeJob, _super);
    function ParttimeJob(workingHour) {
        var _this = _super.call(this, "Parttime") || this;
        _this.workingHour = workingHour;
        return _this;
    }
    ParttimeJob.prototype.calculateSalary = function () {
        return 30000 * this.workingHour;
    };
    return ParttimeJob;
}(Job));
// --------- Demo ----------
var fulltime = new FulltimeJob();
fulltime.printType();
console.log("L\u01B0\u01A1ng: ".concat(fulltime.calculateSalary().toLocaleString(), " VND"));
var parttime = new ParttimeJob(80); // ví dụ làm 80 giờ
parttime.printType();
console.log("L\u01B0\u01A1ng: ".concat(parttime.calculateSalary().toLocaleString(), " VND"));
