import React from 'react';
import "./Profile.css";
import PropTypes from 'prop-types';

export default function Profile({name, role, avatar}) {
    return (
        <div className="profile-card">
            <img src={avatar} alt={`${name}'s avatar`} className="profile-avatar" />
            <h3>{name}</h3>
            <p>{role}</p>
        </div>
    );
}

Profile.propTypes = {
    name: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
};