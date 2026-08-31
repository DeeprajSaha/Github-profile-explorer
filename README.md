# GitHub Profile Explorer

A simple and responsive GitHub Profile Explorer built with **React, Tailwind CSS, Axios, and the GitHub REST API**.

Search for any GitHub username and explore their profile information and public repositories.

## 🚀 Features

* 🔍 Search GitHub users by username
* 👤 Display GitHub profile information
* 🖼️ Display profile avatar
* 📝 Display name, username, and bio
* 📍 Display location
* 👥 Display followers and following
* 📦 Display public repository count
* 📚 Display public repositories
* ⭐ Display repository stars
* 🍴 Display repository forks
* 💻 Display repository programming language
* 🔗 Direct links to GitHub profiles and repositories
* 📱 Responsive UI

## 🛠️ Tech Stack

* React
* Tailwind CSS
* Axios
* JavaScript
* GitHub REST API
* Vite

## 🔎 Live

https://github-profile-explorer-eta.vercel.app/

## 📸 Preview

<img width="2524" height="1287" alt="image" src="https://github.com/user-attachments/assets/a0297a11-f946-4ecb-bbd2-9a1fa87eaaad" />
<img width="1989" height="1006" alt="image" src="https://github.com/user-attachments/assets/42c194f7-743f-466c-90ff-24428e7ca283" />


## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/github-profile-explorer.git
```

Go into the project:

```bash
cd github-profile-explorer
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## 🔌 API

This project uses the GitHub REST API to retrieve public GitHub user and repository information.

User endpoint:

```text
https://api.github.com/users/{username}
```

Repositories endpoint:

```text
https://api.github.com/users/{username}/repos
```

## 📂 Project Structure

```text
src/
├── components/
│   ├── RepoCard.jsx
│   ├── RepoList.jsx
│   └── SearchBox.jsx
│
├── App.jsx
├── main.jsx
└── index.css
```

## 🎯 Purpose

This project was built to practice:

* React state management
* `useState`
* `useEffect`
* API requests with Axios
* Conditional rendering
* Passing props between components
* Rendering lists with `.map()`
* Working with REST APIs
* Tailwind CSS
* Handling asynchronous data

## 📄 License

This project is open source and available under the MIT License.
