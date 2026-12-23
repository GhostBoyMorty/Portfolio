import React from "react";
import projectPlaceholder from '../assets/images/project-placeholder.svg';
import '../assets/styles/Project.scss';

function Project() {
    return(
    <div className="projects-container" id="projects">
        <h1>Personal Projects</h1>
        <div className="projects-grid">
            {[1, 2, 3, 4].map((projectNumber) => (
                <div className="project" key={projectNumber}>
                    <img src={projectPlaceholder} className="zoom" alt={`Placeholder for Project ${projectNumber}`} width="100%"/>
                    <h2>Project {projectNumber}</h2>
                    <p>Project details will be added here.</p>
                </div>
            ))}
        </div>
    </div>
    );
}

export default Project;