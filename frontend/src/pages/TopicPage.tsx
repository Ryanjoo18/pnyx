import { getTopicById } from "../api/topics";
import { getPostsByTopic, createPost, deletePost } from "../api/posts";
import Topic from "../types/Topic";
import Post from "../types/Post";
import PostCard from "../components/PostCard";
import CreatePostForm from "../components/CreatePostForm";
import { useParams } from "react-router-dom";
import { Box, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import React from "react";

const TopicPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const topicId = Number(id);

    const [topic, setTopic] = useState<Topic | null>(null);
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);

    // Fetch topic and posts
    useEffect(() => {
        const fetchData = async () => {
            try {
                const topicData = await getTopicById(topicId);
                const postsData = await getPostsByTopic(topicId);
                setTopic(topicData);
                setPosts(postsData);
            } catch (err) {
                console.error(err);
                setTopic(null);
                setPosts([]);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [topicId]);

    // Handle creating a new post
    const handleCreatePost = async (post: Post) => {
        try {
            const created = await createPost(topicId, post.subject, post.description);
            setPosts((prev) => [created, ...prev]);
        } catch (err) {
            console.error(err);
            alert("Failed to create post");
        }
    };

    // Handle deleting a post
    const handleDeletePost = async (postId: number) => {
        try {
            await deletePost(postId);
            setPosts((prev) => prev.filter((p) => p.post_id !== postId));
        } catch (err) {
            console.error(err);
            alert("Failed to delete post");
        }
    };

    if (loading) return <p>Loading...</p>;
    if (!topic) return <p>Topic not found</p>;

    return (
        <Box sx={{ width: "100%" }}>
            <Typography variant="h4" gutterBottom>
                {topic.topic_name}
            </Typography>

            <CreatePostForm onCreate={handleCreatePost} />

            {posts.length === 0 ? (
                <Typography>No posts yet.</Typography>
            ) : (
                posts.map((post) => (
                    <PostCard
                        key={post.post_id}
                        post={post}
                        onDelete={handleDeletePost} // Pass delete function to PostCard
                    />
                ))
            )}
        </Box>
    );
};

export default TopicPage;
