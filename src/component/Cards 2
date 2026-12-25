import React, { useState } from 'react';
import GithubBlack from '../assets/github_black.png';
import GithubWhite from '../assets/github_white.png';
import './Cards.css';

const Cards = (props) => {
    const { id, name, description, tags, demo, github } = props.data;
    const [githubIcon, setGithubIcon] = useState(GithubBlack);

    return (
        <li
            key={id}
            className="cards-container"
            onMouseEnter={() => setGithubIcon(GithubWhite)}
            onMouseLeave={() => setGithubIcon(GithubBlack)}
        >
            <h2 className="cards-title">{name}</h2>
            <h2 className="cards-description">{description}</h2>
            <div className="tags">
                {tags.map((t, id) => (
                    <span key={id} className="cards-tag">#{t}</span>
                ))}
            </div>
            <footer className="cards-footer">
                <a href={demo} target="_blank" className="cards-link">Visit</a>
                <a href={github} target="_blank" className="cards-git">
                    <img src={githubIcon} alt="GitHub" />
                </a>
            </footer>
        </li>
    );
};

export default Cards;
