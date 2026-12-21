import today from "./today";

const pi = 3.14;
function secondPi() {
  return pi * 2;
}

function thirdPi() {
  return pi * 3;
}

export default pi;
export {secondPi, thirdPi, today};

// We do not export secondPi() because () this execute immediately here but we want to execute it on main.jsx
// We can import or export js file as well 

// Only one default value is possible 
