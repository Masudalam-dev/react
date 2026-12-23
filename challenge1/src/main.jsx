import { createRoot } from "react-dom/client";
import "/src/style.css";

const root = createRoot(document.getElementById("root"));

const hour = new Date().getHours();
let period = "";
let color = "";

switch(true) {
    case hour >= 0 && hour < 12:
        period = "Good Morning";
        color = {color: "red"};
        break;
    case hour >= 12 && hour <= 18:
        period = "Good Afternoon";
        color = {color: "green"};
        break;
    case hour > 18 && hour <= 23:
        period = "Good Evening";
        color = {color: "skyblue"}
        break;
    default:
        period = "Have fun";
        break;
}


root.render(
    <h1 className="heading" style={color} > {period}</h1>
)


// when there is strict match then use switch case like switch(hour) {case 9: case10:}
// Otherwise use if else statement and suits here the best