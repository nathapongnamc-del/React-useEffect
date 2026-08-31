import React from "react";

interface Subject {
  id: string;
  subjectName: string;
}

const subjects: Subject[] = [
  { id: "sub-01", subjectName: "การพัฒนาซอฟต์แวร์ด้วยเทคโนโลยี Front-End" },
  { id: "sub-02", subjectName: "การพัฒนาเว็บแอปพลิเคชัน" },
  { id: "sub-03", subjectName: "ระบบฐานข้อมูล" },
];

const SubjectList: React.FC = () => {
  return (
    <div>
      <h3>รายวิชาที่ลงทะเบียน</h3>
      <ul>
        {subjects.map((subject) => (
          <li key={subject.id}>{subject.subjectName}</li>
        ))}
      </ul>
    </div>
  );
};

export default SubjectList;
