import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProject } from "../api/projectsApi";


export default function ProjectDetail() {

    const { id } = useParams();

    const [project, setProject] = useState(null);


    useEffect(() => {

        getProject(id)
            .then(data => {
                setProject(data);
            });

    }, [id]);


    if (!project) {
        return (
            <div className="container mt-5">
                <h3>Caricamento...</h3>
            </div>
        );
    }


    return (
        <div className="container mt-5">
            <img
                src={project.image || "https://via.placeholder.com/600x400"}
                className="img-fluid rounded mb-3"
                alt={project.title}
            />

            <h1>{project.title}</h1>

            <p>
                {project.description}
            </p>

            {project.type && (
                <p>
                    Tipo: {project.type.name}
                </p>
            )}
            <h3>Tecnologie:</h3>

            <ul>
                {project.technologies.map(technology => (
                    <li key={technology.id}>
                        {technology.name}
                    </li>
                ))}
            </ul>
            <a
                href={project.github_link}
                target="black"
                rel="noreferrer"
                classname="btn btn-dark mt-3"
            >
                Github
            </a>

        </div>
    );
}