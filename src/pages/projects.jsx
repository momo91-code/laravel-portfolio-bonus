import { useEffect, useState } from "react";
import { getProjects } from "../api/projectsApi";
import Cards from "../components/projectCard";


export default function Projects() {

    const [projects, setProjects] = useState([]);


    useEffect(() => {

        getProjects()
            .then(data => {
                setProjects(data);
            });

    }, []);


    return (
        <div className="container">
            <div className="row">
                {projects.map(project => (
                    <div className="col-md-4 mb-4" key={project.id}>
                        <Cards project={project} />
                    </div>
                ))}
            </div>
        </div>
    );
}