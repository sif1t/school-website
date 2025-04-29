// In-memory database for students
const students = [];
let idCounter = 1;

class Student {
    constructor(data) {
        this.id = idCounter++;
        this.studentName = data.studentName;
        this.dateOfBirth = data.dateOfBirth;
        this.gender = data.gender;
        this.appliedClass = data.appliedClass;
        this.previousSchool = data.previousSchool || '';
        this.previousGrade = data.previousGrade || '';
        this.parentName = data.parentName;
        this.relationship = data.relationship || 'Parent';
        this.contactNumber = data.contactNumber;
        this.alternateContactNumber = data.alternateContactNumber || '';
        this.email = data.email;
        this.address = data.address;
        this.birthCertificateUploaded = data.birthCertificateUploaded || false;
        this.transferCertificateUploaded = data.transferCertificateUploaded || false;
        this.reportCardsUploaded = data.reportCardsUploaded || false;
        this.photosUploaded = data.photosUploaded || false;
        this.bloodGroup = data.bloodGroup || '';
        this.healthIssues = data.healthIssues || '';
        this.additionalNotes = data.additionalNotes || '';
        this.applicationStatus = data.applicationStatus || 'pending';
        this.applicationFeeStatus = data.applicationFeeStatus || 'not-paid';
        this.applicationDate = data.applicationDate || new Date();
        this.lastUpdated = new Date();
    }

    // Static methods for CRUD operations
    static create(data) {
        const student = new Student(data);
        students.push(student);
        return student;
    }

    static findAll() {
        // Sort by application date, newest first
        return [...students].sort((a, b) =>
            new Date(b.applicationDate) - new Date(a.applicationDate)
        );
    }

    static findById(id) {
        const idNum = parseInt(id);
        return students.find(s => s.id === idNum);
    }

    static updateById(id, data) {
        const idNum = parseInt(id);
        const index = students.findIndex(s => s.id === idNum);

        if (index === -1) return null;

        // Keep id and create date, update everything else
        const oldStudent = students[index];
        const updatedStudent = {
            ...oldStudent,
            ...data,
            id: oldStudent.id,
            applicationDate: oldStudent.applicationDate,
            lastUpdated: new Date()
        };

        students[index] = updatedStudent;
        return updatedStudent;
    }

    static deleteById(id) {
        const idNum = parseInt(id);
        const index = students.findIndex(s => s.id === idNum);

        if (index === -1) return false;

        students.splice(index, 1);
        return true;
    }
}

module.exports = Student;