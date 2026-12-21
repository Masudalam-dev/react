import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import * as appData from "./App";
// import PIE, {secondPi, thirdPi, today} from './App';


// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <h1>{today()}</h1>
//     <ul>
//       <li>{PIE}</li>
//       <li>{secondPi()}</li>
//       <li>{thirdPi()}</li>
//     </ul>
//   </StrictMode>,
// )

// It is not necessary to match the name of default value like pi we can name anyhing 
// But in case of other export value we need to match the name 


// We can also use * to get all export values
createRoot(document.getElementById('root')).render(
  <StrictMode>
  <h1>{appData.today()}</h1>
  <ul>
    <li>{appData.default}</li>
    <li>{appData.secondPi()}</li>
    <li>{appData.thirdPi()}</li>
  </ul>
  </StrictMode>
)
