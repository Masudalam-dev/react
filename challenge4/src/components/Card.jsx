import "./Card.css";

function Card({name, img, tel, email}) {
    return (

        <article className="card">
            <div className="card__header">
                <h2 className="card__title">{name}</h2>
            </div>
            
            <div className="card__body">
                <div 
                className="card__avatar"
                style={{backgroundImage: `url(${img})` }}
                aria-label={`${name}'s profile.`}
                />  
            
                <div className="card__details">
                    <p className="card__phone">{tel}</p>
                    <p className="card__email">{email}</p>
                </div>
            </div>
            
        </article>
       
    )
}

export default Card;


