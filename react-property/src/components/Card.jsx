import "/src/css/card.css";

function Card(props) {

    return ( 
        <div className="cards">
            <h2>{props.name}</h2>
            <img 
            className="image"
            src={props.img}
            alt={props.name} 
            />
            <p>{props.tel}</p>
            <p>{props.email}</p>
            <p>{props.description}</p>
        </div>
    )
}

export default Card;