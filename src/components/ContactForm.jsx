import React, { useState } from 'react';
import layoutImage from '../assets/house.png';

const ContactForm = () => {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form data:', form);
    
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
      <div>
        <p></p>
        <h1></h1>
      </div>
      <div className="w-full max-w-md bg-gray-200 shadow-lg rounded overflow-hidden">
        <img src={layoutImage} alt="Layout" className="w-full object-cover" />
        <form onSubmit={handleSubmit} className="p-6 space-y-4 bg-[#D9D9D9]">
          <h2 className="text-center text-lg font-semibold text-gray-800">ОТПРАВИТЬ ЗАЯВКУ</h2>

          <input
            type="text"
            name="name"
            placeholder="ФИО"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border-b border-black "
          />

          <input
            type="tel"
            name="phone"
            placeholder="+998 __ ___ __ __"
            value={form.phone}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border-b border-black"
          />

          <input
            type="email"
            name="email"
            placeholder="E-mail"
            value={form.email}
            onChange={handleChange}
            className="w-full px-4 py-2 border-b border-black"
          />

          <input
            type="text"
            name="service"
            placeholder="Услуга"
            value={form.service}
            onChange={handleChange}
            className="w-full px-4 py-2 border-b border-black"
          />

          <textarea
            name="message"
            placeholder="Дополнительная информация"
            value={form.message}
            onChange={handleChange}
            className="w-full px-4 py-2 border-b border-black resize-y min-h-[80px]"
          />
            <div className="max-w-xl mx-auto p-6 rounded bg-[#D9D9D9]">
      <div className="mb-4">
        <label className="block text-gray-700 font-semibold mb-2">ГОРОД</label>
        <input
          type="text"
          className="w-full border-b border-black outline-none bg-transparent"
          placeholder="Введите город"
        />
      </div>

      
      <div className="mb-4">
        <p className="font-semibold mb-2">ХОТИТЕ ОТКРЫТЬ:</p>
        {[
          "Фитнес студия",
          "Фитнес клуб",
          "Домашний Спортзал",
          "Тренажерный Зал В Отеле, Санатории",
          "Корпоративный спортзал",
        ].map((label, idx) => (
          <div key={idx} className="flex items-center mb-1">
            <input type="radio" id={`open-${idx}`} name="openType" className="mr-2" />
            <label htmlFor={`open-${idx}`}>{label}</label>
          </div>
        ))}
      </div>

    
      <div className="mb-4">
        <p className="font-semibold mb-2">ПЛАНИРУЕМЫЙ СРОК ЗАПУСКА ПРОЕКТА:</p>
        {[
          "Фитнес студия",
          "Фитнес клуб",
          "Домашний Спортзал",
          "Тренажерный зал в отеле, санатории",
          "Корпоративный Спортзал",
        ].map((label, idx) => (
          <div key={idx} className="flex items-center mb-1">
            <input type="radio" id={`plan-${idx}`} name="planType" className="mr-2" />
            <label htmlFor={`plan-${idx}`}>{label}</label>
          </div>
        ))}
      </div>

 
      <div className="mb-4">
        <p className="font-semibold mb-2">КАКИЕ УСЛУГИ ВАС ИНТЕРЕСУЮТ:</p>
        {[
          "Консультация",
          "Подбор Оборудования",
          "Расстановка Тренажеров На Плане",
          "Лизинг",
        ].map((label, idx) => (
          <div key={idx} className="flex items-center mb-1">
            <input type="checkbox" id={`service-${idx}`} className="mr-2" />
            <label htmlFor={`service-${idx}`}>{label}</label>
          </div>
        ))}
      </div>


      <div className="mb-4">
        <p className="font-semibold mb-2">ЗАГРУЗИТЬ ПЛАН ПОМЕЩЕНИЯ</p>
        <label className="inline-block bg-blue-500 text-white px-4 py-2 rounded cursor-pointer hover:bg-blue-600">
          ADD FILES
          <input type="file" multiple className="hidden" />
        </label>
      </div>

      <div className="mb-4">
        <label className="block font-semibold mb-2">КОММЕНТАРИЙ</label>
        <textarea className="w-full border-b border-black outline-none bg-transparent resize-none h-24" />
      </div>
    </div>
          <button
            type="submit"
            className="w-full bg-sky-500 text-white font-bold py-2 rounded hover:bg-sky-600 transition"
          >
            Отправить
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;
