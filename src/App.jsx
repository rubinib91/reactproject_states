import React, { useState } from 'react';
import './App.css';

function App() {
  const [name,setName]=useState("Eniyaa");
  const [standard,setStandard]=useState("5th standard");
  const [school,setSchool]=useState("AVM School");
  const [fname,setFname]=useState("Prabhakaran");
  const [mname,setMname]=useState("Ruba");
  const [native,setNative]=useState("Chennai");
  const [age,setAge]=useState(10);
  const [idnum,setIdnum]=useState(123);
  const [phone,setPhone]=useState(9965123454);
  const [adhar,setAdhar]=useState(4352452);
  const [empty,setEmpty]=useState("Agan");
  const [data,setData]=useState(1);
  const [active,setActive]=useState("false");
  const [frontend,setFrontend]=useState(["html"," css"," js"," react"]);
  const [fruits,setFruits]=useState(["Apple"," Orange", " Mango"]);
  const [vegetables,setVegetables]=useState(["Pototo", " Carrot", " Beans"]);
  const [animals,setAnimals]=useState(["Lion"," Tiger"]);

  // Objects
  const [studentDetails, setStudentDetails] = useState({
    rollNo: 101, section: "A", teacher: "Sundar", marks: { tamil: 90, english: 88, maths: 95 }
  });

  const [carDetails, setCarDetails] = useState({
    brand: "Toyota", model: "Innova", year: 2020, owner: { name: "Kumar", license: "TN45 9087" }
  });

  const [movie, setMovie] = useState({
    title: "Leo", hero: "Vijay", releaseYear: 2023, ratings: { imdb: 8.5, audience: "Excellent" }
  });

  // Array of Objects
  const [students, setStudents] = useState([
    { id: 1, name: "Arun", mark: 90 },
    { id: 2, name: "Priya", mark: 85 },
    { id: 3, name: "Kavin", mark: 78 }
  ]);

  const [products, setProducts] = useState([
    { name: "Laptop", price: 55000, brand: "Dell" },
    { name: "Mobile", price: 25000, brand: "Samsung" },
    { name: "Headphone", price: 2000, brand: "Boat" }
  ]);

  const [employees, setEmployees] = useState([
    { id: 101, name: "Siva", dept: "HR" },
    { id: 102, name: "Anitha", dept: "Finance" },
    { id: 103, name: "Mani", dept: "Developer" }
  ]);

  const handleClick = () => {
    setName("Khaviuhan");
    setStandard("4th standard");
    setSchool("KVM School");
    setFname("Prabhu");
    setMname("Rubini");
    setNative("Erode");
    setAge(4);
    setIdnum(456);
    setPhone(897867543);
    setAdhar(981234);
    setEmpty("null");
    setData("false");
    setActive("true");
    setFrontend([...frontend, " mangodb", " nodejs"]);
    setFruits([...fruits, " Pineapple"]);
    setVegetables([...vegetables, " Onion"]);
    setAnimals([...animals, " Elephant"]);
    setStudentDetails({ rollNo: 202, section: "B", teacher: "Divya", marks: { tamil: 92, english: 90, maths: 99 }});
    setCarDetails({ brand: "Honda", model: "City", year: 2023, owner: { name: "Suresh", license: "TN10 5567" }});
    setMovie({ title: "Jailer", hero: "Rajinikanth", releaseYear: 2023, ratings: { imdb: 8.9, audience: "Super Hit" }});
    setStudents([...students, { id: 4, name: "Meena", mark: 92 }]);
    setProducts([...products, { name: "Smartwatch", price: 3000, brand: "Noise" }]);
    setEmployees([...employees, { id: 104, name: "Divya", dept: "Designer" }]);
  }

  return (
    <div>
      <h1>React State Display</h1>
      <div className="container">
        <div className="card">
          <h2>String Values</h2>
          <p>The name is: {name}</p>
          <p>Standard: {standard}</p>
          <p>School: {school}</p>
          <p>Father: {fname}</p>
          <p>Mother: {mname}</p>
          <p>Native: {native}</p>
        </div>

        <div className="card">
          <h2>Numbers / Boolean</h2>
          <p>Age: {age}</p>
          <p>ID: {idnum}</p>
          <p>Phone: {phone}</p>
          <p>Aadhar: {adhar}</p>
          <p>Null Value: {empty}</p>
          <p>Boolean: {data}</p>
          <p>Active: {active}</p>
        </div>

        <div className="card">
          <h2>Arrays</h2>
          <p>Frontend: {frontend.join(", ")}</p>
          <p>Fruits: {fruits.join(", ")}</p>
          <p>Vegetables: {vegetables.join(", ")}</p>
          <p>Animals: {animals.join(", ")}</p>
        </div>

        <div className="card">
          <h2>Object: Student Details</h2>
          <p>Roll No: {studentDetails.rollNo}</p>
          <p>Section: {studentDetails.section}</p>
          <p>Teacher: {studentDetails.teacher}</p>
          <p>Tamil: {studentDetails.marks.tamil}</p>
          <p>English: {studentDetails.marks.english}</p>
          <p>Maths: {studentDetails.marks.maths}</p>
        </div>

        <div className="card">
          <h2>Object: Car Details</h2>
          <p>Brand: {carDetails.brand}</p>
          <p>Model: {carDetails.model}</p>
          <p>Year: {carDetails.year}</p>
          <p>Owner: {carDetails.owner.name}</p>
          <p>License: {carDetails.owner.license}</p>
        </div>

        <div className="card">
          <h2>Object: Movie Details</h2>
          <p>Title: {movie.title}</p>
          <p>Hero: {movie.hero}</p>
          <p>Year: {movie.releaseYear}</p>
          <p>IMDB: {movie.ratings.imdb}</p>
          <p>Audience: {movie.ratings.audience}</p>
        </div>

        <div className="card">
          <h2>Array of Objects: Students</h2>
          {students.map((s)=>(
            <p key={s.id}>{s.id} — {s.name} — Marks: {s.mark}</p>
          ))}
        </div>

        <div className="card">
          <h2>Array of Objects: Products</h2>
          {products.map((p, i)=>(
            <p key={i}>{p.name} — ₹{p.price} — {p.brand}</p>
          ))}
        </div>

        <div className="card">
          <h2>Array of Objects: Employees</h2>
          {employees.map((e)=>(
            <p key={e.id}>{e.id} — {e.name} — {e.dept}</p>
          ))}
        </div>
      </div>

      <div style={{textAlign: "center"}}>
        <button className="button" onClick={handleClick}>Update All</button>
      </div>
    </div>
  );
}

export default App;
