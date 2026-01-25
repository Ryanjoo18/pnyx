import Home from "./pages/Home";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import NavBar from "./components/NavBar";
import TopicPage from "./pages/TopicPage";
import PostPage from "./pages/PostPage";
import Register from "./pages/Register";
import Topics from "./pages/Topics";
import React from "react";
import "./css/App.css";
import { Routes, Route } from "react-router-dom";

function App() {
    return (
        <>
            <NavBar />
            <main className="main-content">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/topics" element={<Topics />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/settings" element={<Settings />} />
                    <Route path="/topics/:id" element={<TopicPage />} />
                    <Route path="/posts/:id" element={<PostPage />} />
                </Routes>
            </main>
        </>
    );
}

export default App;
