import { useContext } from "react";
import CourseCard from "../../components/cardComponent/CardComponent";
import courses from "../../data/courses";
import { ThemeContext } from "../../context/ThemeContext";
import './dashboard.css';

function Dashboard() {

    const {theme} = useContext(ThemeContext);

    return (
        <div className={`dashboard ${theme}`}>
            <div className="dashboard-header">
                <p className="eyebrow">Dashboard</p>
                <h1>Course Library</h1>
                <p className="dashboard-subtitle">A minimal catalog of practice courses and learning tracks.</p>
            </div>
            {courses.map(course => (
                <div key={course.id}>
                    <CourseCard
                        image={course.image}
                        title={course.title}
                        instructor={course.instructor}
                        price={course.price}
                        level={course.level}
                        duration={course.duration}
                    />
                </div>
            ))}

        </div>
    )
}

export default Dashboard;