
function Card(props) {
    return (
        <div key={props.id} className="card">
            <img src={props.img} />
            <h5>{props.name}</h5> 
            <p>${props.price}</p>
        </div>

    );
}

export default Card;