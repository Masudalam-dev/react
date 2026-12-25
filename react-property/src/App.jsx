import Card from "../components/Card";

function App() {
  return (
    <div>
      <h1>My Personal Data</h1>
      <Card 
      name = "Salman Khan" 
      img = "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Salman_Khan_in_2023_%281%29_%28cropped%29.jpg/500px-Salman_Khan_in_2023_%281%29_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail"
      tel = "+91 1234567890"
      email = "salman@gmail.com"
      description = "Salman Khan here, superStar from India"
      />

      <Card 
      name = "Shahrukh Khan"
      img = "https://upload.wikimedia.org/wikipedia/commons/6/6e/Shah_Rukh_Khan_graces_the_launch_of_the_new_Santro.jpg?utm_source=simple.wikipedia.org&utm_campaign=parser&utm_content=thumbnail_unscaled"
      tel = "+91 1234567890"
      email = "shahrukh Khan"
      description = "Shahrukh Khan here, superStar from India"
      />

      <Card
      name = "Aamir Khan"
      img = "https://upload.wikimedia.org/wikipedia/commons/5/50/Aamir_Khan_after_a_spa_session_in_Bandra.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail_unscaled"
      tel = "+91 1234567890"
      email = "Aamir Khan"
      description = "Aamir Khan here, superStar from India"
      />
    </div>
  )
  
}

export default App;