import React from "react";

interface OrderStatusProps {
  isPaid: boolean;
}

const OrderStatus: React.FC<OrderStatusProps> = ({ isPaid }) => {
  return <p>สถานะการชำระเงิน: {isPaid ? "ชำระเงินแล้ว" : "ยังไม่ชำระเงิน"}</p>;
};

export default OrderStatus;
