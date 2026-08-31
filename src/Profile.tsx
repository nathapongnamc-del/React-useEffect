import React from "react";

interface ProfileProps {
  name: string;
  age: number;
}

const Profile: React.FC<ProfileProps> = ({ name, age }) => {
  return (
    <>
      <p>
        ชื่อ: {name} อายุ: {age} ปี
      </p>
      <button>ดูโปรไฟล์เต็ม</button>
    </>
  );
};

export default Profile;
