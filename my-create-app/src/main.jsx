import { createRoot } from 'react-dom/client';
import "./index.css";
import biryani from "/src/assets/images.jpg";

const root = createRoot(document.getElementById("root"));

const chickenFry = {
  color: "gold",
  fontSize: "20px",
  fontFamily: "cursive",
}

root.render(
<>
  <div>
    <h1 className='heading' contentEditable={false} spellCheck={true}>Favourite Food</h1>
    <ul>
      <li style={{color: "red", border: "2px solid green"}}>Chicken Biryani</li>
      <li style={chickenFry}>Chicken Fry</li>
      <li>Pizza</li>
    </ul>
  </div>

  <div>
    <img className='food-img' src= {biryani + "?grayScale"} alt="Chicken Biryani" />
    <img className='food-img' src="/img/pizza.jpg" alt="pizza" />
    <img className='food-img' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnsQBBRVpnHh-kPNaTtJ5oLorgLvFi6wOr62D60XIyhg&s=10" alt="Chicken Fry" />
    
  </div>
</>
)
