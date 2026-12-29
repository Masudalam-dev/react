import Avatar from "./Avatar";
import "./Card.css";

function Card(props) {
    return (

        <article className="card">
            <div className="card__header">
                <h2 className="card__title">{props.name}</h2>
            </div>
            
            <div className="card__body">
                <Avatar>
                    img = {props.img}
                </Avatar>
            
                <div className="card__details">
                    <p className="card__phone">{props.tel}</p>
                    <p className="card__email">{props.email}</p>
                </div>
            </div>
            
        </article>
       
    )
}

export default Card;