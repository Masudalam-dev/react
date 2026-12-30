import Avatar from "./Avatar";
import Detail from "./Detail";
import "./Card.css";

function Card(props) {
    return (

        <article className="card">
            <div className="card__header">
                <h2 className="card__title">{props.name}</h2>
            </div>
            
            <div className="card__body">
                <Avatar 
                img = {props.img}
                />
                <div className="card__details">
                    <Detail info = {props.tel}/>
                    <Detail info = {props.email} />
                    {/* <Detail info = {props.name} /> */}
                    
                </div>
            </div>
            
        </article>
       
    )
}

export default Card;
export { Avatar };