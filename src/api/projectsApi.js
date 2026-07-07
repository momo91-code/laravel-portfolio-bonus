export async function getProjects() {
    const response = await fetch("http://127.0.0.1:8000/api/projects");

    const data = await response.json();

    return data.data;
}

export async function getProject(id) {
    const response = await fetch(`http://127.0.0.1:8000/api/projects/${id}`);

    const data = await response.json();

    return data.data;
}