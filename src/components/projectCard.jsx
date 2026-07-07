import { Link } from "react-router-dom";

export default function Cards({ project }) {
    return (
        <div className="card h-100 mt-5">

            <img
                src={project.image || "https://via.placeholder.com/600x400"}
                className="card-img-top"
                alt={project.title}
            />

            <div className="card-body">

                <h5 className="card-title">
                    {project.title}
                </h5>

                <p className="card-text">
                    {project.description}
                </p>

                {project.type && (
                    <p>
                        Tipo: {project.type.name}
                    </p>
                )}

                <a
                    href={project.github_link}
                    className="btn btn-primary me-2"
                    target="_blank"
                >
                    GitHub
                </a>

                <Link
                    to={`/projects/${project.id}`}
                    className="btn btn-primary"
                >
                    Visualizza
                </Link>

            </div>
        </div>
    )
}
