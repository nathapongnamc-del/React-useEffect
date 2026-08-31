import React from "react";

interface NotificationBadgeProps {
  unreadCount: number;
}

const NotificationBadge: React.FC<NotificationBadgeProps> = ({
  unreadCount,
}) => {
  return (
    <div>
      {/* ⚠️ ข้อระวัง: ต้องใช้ unreadCount > 0 
          เพราะถ้าเขียน unreadCount && ... เมื่อค่าเป็น 0 
          React จะนำเลข 0 ออกมาแสดงบนหน้าจอ */}
      {unreadCount > 0 && <p>มี {unreadCount} ข้อความใหม่</p>}
    </div>
  );
};

export default NotificationBadge;
