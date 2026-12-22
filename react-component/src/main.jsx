import { createRoot } from "react-dom/client";
import Heading from "./components/Heading";
import List from "./components/List";
import "/src/index.css"

const root = createRoot(document.getElementById("root"));

root.render(
  <div>
    <Heading />
    <List> </List>

  </div>
)

// Instead of writing all code in one place which will be quite junk we make seperate jsx file for different component
