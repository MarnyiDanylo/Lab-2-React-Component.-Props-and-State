import React from 'react'
import './App.css'
import Profile from './components/Profile'

function App() {
  const users = [
    {
      name: "Alice Johnson",
      role: "Software Engineer",
      avatar: "https://untitledui.com/images/avatars/olivia-rhye"
    },
    {
      name: "Bob Smith",
      role: "Product Manager",
      avatar: "https://untitledui.com/images/avatars/orlando-diggs"
    },
    {
      name: "Charlie Brown",
      role: "UX Designer",
      avatar: "https://untitledui.com/images/avatars/alec-whitten"
    },
    {
      name: "Diana Prince",
      role: "Data Scientist",
      avatar: "https://untitledui.com/images/avatars/katherine-moss"
    },
    {
      name: "Ethan Hunt",
      role: "DevOps Engineer",
      avatar: "https://untitledui.com/images/avatars/lyle-kauffman"
    },
    {
      name: "Fiona Gallagher",
      role: "Marketing Specialist",
      avatar: "https://untitledui.com/images/avatars/aliah-lane"
    },
    {
      name: "George Martin",
      role: "Technical Writer",
      avatar: "https://untitledui.com/images/avatars/riley-moore"
    },
    {
      name: "Hannah Lee",
      role: "QA Engineer",
      avatar: "https://untitledui.com/images/avatars/jayden-moss"
    }
  ];

  return (
    <div className="app">
      <h1>User Profiles</h1>
      <div className="profile-list">
        {users.map((user, index) => (
          <Profile
            key={index}
            name={user.name}
            role={user.role}
            avatar={user.avatar}
          />
        ))}
      </div>
    </div>
  );
}

export default App
