import TopicCard from "../components/TopicCard";
import CreateTopicForm from "../components/CreateTopicForm";
import Topic from "../types/Topic";
import { getTopics, deleteTopic, updateTopic } from "../api/topics";
import { Typography } from "@mui/material";
import { useEffect, useState } from "react";
import React from "react";

function Topics() {
    const [topics, setTopics] = useState<Topic[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Fetch topics on component mount
    useEffect(() => {
        const fetchTopics = async () => {
            try {
                setLoading(true);
                const data = await getTopics();
                setTopics(data);
            } catch (err) {
                setError((err as Error).message);
            } finally {
                setLoading(false);
            }
        };

        fetchTopics();
    }, []);

    // Handle topic deletion
    const handleDelete = async (id: number) => {
        try {
            await deleteTopic(id);
            setTopics((prev) => prev.filter((t) => t.topic_id !== id));
        } catch (err) {
            alert("Failed to delete topic");
        }
    };

    // Handle topic creation
    const handleTopicCreated = (topic: Topic) => {
        setTopics((prev) => [...prev, topic]);
    };

    // Handle topic editing
    const handleEdit = async (id: number, newName: string) => {
        try {
            const updated = await updateTopic(id, newName);
            setTopics((prev) => prev.map((t) => (t.topic_id === id ? updated : t)));
        } catch {
            alert("Failed to edit topic");
        }
    };

    return (
        <div className="home">
            <div className="topic-list">
                <Typography variant="h4" gutterBottom>
                    Topics
                </Typography>

                {/* Create topic */}
                <CreateTopicForm onTopicCreated={handleTopicCreated} />

                <br />

                {loading && <p>Loading topics...</p>}

                {error && <p style={{ color: "red" }}>{error}</p>}

                {/* List of topics */}
                <div className="topic-list">
                    {topics.length === 0 && !loading && <p>No topics yet.</p>}
                    {topics.map((topic) => (
                        <TopicCard key={topic.topic_id} topic={topic} onDelete={handleDelete} onEdit={handleEdit} />
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Topics;
