import "./Avatar.css";

function Avatar(props) {
    return (
        <img 
        className="avatar" 
        src= {props.img}
        alt={props.name}
        style={{
            width: props.width,
            height: props.height
        }}
        />
    )
}

export default Avatar;
