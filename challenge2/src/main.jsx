import { createRoot } from "react-dom/client";
// import * as calculator from "./calculator";

import calculation, {add, substract, multiply, divide} from "./calculator";
createRoot(document.getElementById("root")).render(
    <ul>
        <li>{calculation(1, 2, add)}</li>
        <li>{calculation(7, 2, substract)}</li>
        <li>{calculation(2, 3, multiply)}</li>
        <li>{calculation(5, 2, divide)}</li>
    </ul>
)




// createRoot(document.getElementById("root")).render(
//     <ul>
//         <li>{calculator.add(1, 2)}</li>
//         <li>{calculator.substract(7, 2)}</li>
//         <li>{calculator.multiply(2, 3)}</li>
//         <li>{calculator.divide(5, 2)}</li>
//     </ul>
// )