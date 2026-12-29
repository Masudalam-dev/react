import Card, { Avatar } from "./components/Card";
import "./App.css";

const contacts = [
  {
    id: 1,
    name: "Masud Alam",
    img: "/src/assets/MA_Professional.jpeg",
    tel: "+91 1234567890",
    email : "masud.alam.it2003@gmail.com"
  },
  {
    id: 2,
    name: "Salman Khan",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCY_9PhSmHvgyZjkkwHgOEfTxjgU1DFBmWYtd9wwj_9g&s=10",
    tel: "+91 887766554433",
    email: "salman@gmail.com"
  },
  {
    id: 3,
    name: "Shah Rukh Khan",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYkQIWOI3FtuVpFX00dNUgvUw0AkHcUYYG6J4CeS4etA&s=10",
    tel: "+91 2020202600",
    email: "shahrukh@gmail.com"
  },
  {
    id: 5,
    name: "Aamir Khan",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCLDPdH8X8e4GQ3zVbh2fh5W25B4p6KeD5Gv3WINqXAg&s=10",
    tel: "+91 0101202023",
    email: "Aamir@gmail.com"
  },
  {
    id: 6,
    name: "Hrithik Roshan",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiDt2mFvfrw7nZlHPg9oXy-ZeukH9DY5UNa2LYr7XRVQ&s=10",
    tel: "+91 3546444324",
    email: "hrithik@gmail.com"
  }
]

function App() {

  return (
    <main className="app">
      <section className="app__hero">
        <h1 className="hero__title">Masud Alam</h1>
        <Avatar 
        className = "hero__img"
        img = {contacts[0].img}
        name = {contacts[0].name}
        width = "150px"
        height = "150px"
        />
      </section>

      <section className="app__contacts">
        {contacts.map((contact) => (
          <Card
            key = {contact.id}
            {...contact}
          />
        ))}
      </section>
      
    </main>
  );

}

export default App;