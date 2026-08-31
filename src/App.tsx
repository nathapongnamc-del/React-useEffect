import { useState, useEffect } from "react";

export default function App() {
  const [data, setData] = useState<any[]>([]);
  const [id, setId] = useState<number>(1);
  const [pro, setPro] = useState<any>({});

  // ดึงรายการสินค้าทั้งหมด
  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((item) => setData(item.products));
  }, []);

  // ดึงข้อมูลสินค้าตาม ID
  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((item) => setPro(item));
  }, [id]);

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>ระบบดึงข้อมูล API</h1>

      {/* กล่องแสดงสินค้าเดี่ยว */}
      <div
        style={{
          border: "1px solid #ccc",
          padding: "15px",
          marginBottom: "20px",
          borderRadius: "5px",
        }}
      >
        <h3>สินค้าที่เลือก (ID: {id})</h3>
        <p>
          <b>ชื่อสินค้า:</b> {pro.title || "กำลังโหลด..."}
        </p>
        <p>
          <b>ราคา:</b> ${pro.price}
        </p>
        <button onClick={() => setId(id + 1)}>
          ดึงสินค้า ID ถัดไป ({id + 1})
        </button>
      </div>

      <hr />

      {/* รายการสินค้าทั้งหมด */}
      <h3>รายการสินค้าทั้งหมด</h3>
      <ul>
        {data.map((i: any) => (
          <li key={i.id} style={{ marginBottom: "5px" }}>
            {i.title} - <b>${i.price}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}
