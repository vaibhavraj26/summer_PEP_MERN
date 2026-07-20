import './cardComponent.css';

function CourseCard(props) {

    return (
        <div className="card">
            <img src={props.image} alt="Course Image" />
            <div className="card-body">
                <p className="card-title">{props.title}</p>
                <p>Instructor: {props.instructor}</p>
                <p>Price: {props.price}</p>
                <p>Level: {props.level}</p>
                <p>Duration: {props.duration}</p>
            </div>
        </div>
    )
}

export default CourseCard;