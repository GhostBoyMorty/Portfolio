import React from "react";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import avatarPlaceholder from '../assets/images/avatar-placeholder.svg';
import '../assets/styles/Main.scss';

function Main() {

  return (
    <div className="container">
      <div className="about-section">
        <div className="image-wrapper">
          <img src={avatarPlaceholder} alt="Profile placeholder for Nyakallo Mpho Mohokare" />
        </div>
        <div className="content">
          <div className="social_icons">
            <a href="https://github.com/GhostBoyMorty" target="_blank" rel="noreferrer"><GitHubIcon/></a>
            <a href="https://www.linkedin.com/in/nyakallo-mohokare-640122301/" target="_blank" rel="noreferrer"><LinkedInIcon/></a>
          </div>
          <h1>Nyakallo Mpho Mohokare</h1>
          <p>Third year IT student</p>

          <div className="mobile_social_icons">
            <a href="https://github.com/GhostBoyMorty" target="_blank" rel="noreferrer"><GitHubIcon/></a>
            <a href="https://www.linkedin.com/in/nyakallo-mohokare-640122301/" target="_blank" rel="noreferrer"><LinkedInIcon/></a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Main;