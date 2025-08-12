import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import styled from "./salespiechart.module.css"
import Navbar from '../../components/navbar/Navbar';
import Footer from '../../components/footer/Footer';

// داده‌های نمودار
const data = [
  { name: 'دوره جاوااسکریپت', value: 400 },
  { name: 'دوره پابتون', value: 300 },
  { name: 'دوره سی شارپ ', value: 300 },
  { name: 'دوره php', value: 200 },
  { name: 'دوره فلاتر', value: 278 },
];

// رنگ‌های مربوط به هر بخش
const COLORS = ['#63E6BE', '#7FFF00', '#008000', '#808080', '#C0C0C0'];

// کامپوننت SalesPieChart
const SalesPieChart = () => {
  // تنظیمات مربوط به نمودار
  const chartProps = {
    width: 400,
    height: 400,
    margin: { top: 20, right: 20, bottom: 20, left: 20 }, // اضافه کردن margin برای بهتر شدن ظاهر
  };

  return (
    <>
    <Navbar/>
       <PieChart className={styled.PieChart}{...chartProps}>
      <Pie
        data={data}
        cx="50%"
        cy="50%"
        innerRadius={60}
        outerRadius={120}
        fill="#8884d8"
        paddingAngle={5}
        dataKey="value"
        label // نمایش لیبل روی هر بخش
      >
        {data.map((entry, index) => (
          <Cell key={`cell-${entry.name}-${index}`} fill={COLORS[index % COLORS.length]} />
        ))}
      </Pie>
      <Tooltip /> {/* افزودن Tooltip برای نمایش اطلاعات هنگام hover */}
      <Legend /> {/* افزودن Legend برای نمایش نام هر بخش */}
    </PieChart>
    <Footer/>
    </>
 
  );
};

export default SalesPieChart;