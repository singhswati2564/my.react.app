import "./CV.css";
import style from "./cv.module.css";

function CV() {
    return (
        <div className={style.container}>

            <img
            src="/Users/swatisingh/Desktop/forGridfs/image.jpeg"
            alt="profile"      
            />

            <h1 className="name">Swati Kumari</h1>

            <div className={style.summary}>
                <h2>Summary</h2>
                <p>Motivated BTECH student with a keen interest in software development,
                   proficient in Python and C++. Passionate about leveraging technology to
                   solve complex problems.</p>

            </div>



            <div className="education">
                <h2>Education</h2>
                <p>10th (High School)<br/>
                OMAR girls high school, 2021<br/>
                Marks : 85%</p>

                <p>12th (Intermidiate)<br/>
                SK women's college, 2023<br/>
                Marks : 78.6%</p>
            </div>


        </div>

    );
}

export default CV;