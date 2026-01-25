import Post from "../types/Post";
import Comment from "../types/Comment";
import { deleteComment, getCommentsByPost } from "../api/comments";
import CommentCard from "../components/CommentCard";
import CreateCommentForm from "../components/CreateCommentForm";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Box, Typography, IconButton } from "@mui/material";
import React from "react";

const API_URL = "http://localhost:8080";

export default function PostPage() {
    const { id } = useParams<{ id: string }>();
    const postId = Number(id);

    const [post, setPost] = useState<Post | null>(null);
    const [comments, setComments] = useState<Comment[]>([]);
    const [loadingPost, setLoadingPost] = useState(true);
    const [loadingComments, setLoadingComments] = useState(true);
    const [vote, setVote] = useState<"up" | "down" | null>(null);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const res = await fetch(`${API_URL}/posts/${postId}`);
                if (!res.ok) throw new Error("Failed to fetch post");
                const data = await res.json();
                setPost(data);
            } catch (err) {
                console.error(err);
                setPost(null);
            } finally {
                setLoadingPost(false);
            }
        };
        fetchPost();
    }, [postId]);

    useEffect(() => {
        const fetchComments = async () => {
            try {
                const data = await getCommentsByPost(postId);
                setComments(data);
            } catch (err) {
                console.error(err);
                setComments([]);
            } finally {
                setLoadingComments(false);
            }
        };
        fetchComments();
    }, [postId]);

    const handleCommentCreated = (comment: Comment) => {
        setComments((prev) => [...prev, comment]);
    };

    const handleCommentDelete = async (commentId: number) => {
        try {
            await deleteComment(commentId);
            setComments((prev) => prev.filter((c) => c.comment_id !== commentId));
        } catch (err) {
            alert("Failed to delete comment");
        }
    };

    const handleUpvote = () => setVote(vote === "up" ? null : "up");
    const handleDownvote = () => setVote(vote === "down" ? null : "down");

    if (loadingPost) return <p>Loading post...</p>;
    if (!post) return <p>Post not found</p>;

    return (
        <Box sx={{ width: "100%", mx: "auto" }}>
            {/* Post subject */}
            <Typography variant="h4" gutterBottom>
                {post.subject}
            </Typography>

            {/* Author and timestamp */}
            <Typography
                variant="subtitle2"
                color="text.secondary"
                sx={{ mb: 1, pb: 1, borderBottom: "1px solid #ccc" }}
            >
                By {post.author} | {new Date(post.timestamp).toLocaleString()}
            </Typography>

            {/* Post content card */}
            <Box sx={{ display: "flex", mb: 2 }}>
                {/* Voting panel */}
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        mr: 3,
                        width: 40,
                        pt: 1,
                    }}
                >
                    {/* Upvote */}
                    <IconButton
                        onClick={handleUpvote}
                        sx={{
                            width: 45,
                            height: 45,
                            p: 0,
                            border: "1px solid #ccc",
                            borderRadius: "50%",
                        }}
                    >
                        <Box
                            component="span"
                            sx={{
                                width: 0,
                                height: 0,
                                borderLeft: "10px solid transparent",
                                borderRight: "10px solid transparent",
                                borderBottom: `14px solid ${vote === "up" ? "green" : "#555"}`,
                            }}
                        />
                    </IconButton>

                    {/* Vote count */}
                    <Typography variant="body2" sx={{ mt: 0.5, mb: 0.5 }}>
                        0
                    </Typography>

                    {/* Downvote */}
                    <IconButton
                        onClick={handleDownvote}
                        sx={{
                            width: 45,
                            height: 45,
                            p: 0,
                            transform: "rotate(180deg)",
                            border: "1px solid #ccc",
                            borderRadius: "50%",
                        }}
                    >
                        <Box
                            component="span"
                            sx={{
                                width: 0,
                                height: 0,
                                borderLeft: "10px solid transparent",
                                borderRight: "10px solid transparent",
                                borderBottom: `14px solid ${vote === "down" ? "red" : "#555"}`,
                            }}
                        />
                    </IconButton>
                </Box>

                {/* Post description */}
                <Box sx={{ flex: 1, pt: 1 }}>
                    <Typography variant="body1">{post.description}</Typography>
                </Box>
            </Box>

            {/* Comments section */}
            <Typography variant="h5" sx={{ mb: 1 }}>
                Comments
            </Typography>

            {loadingComments ? (
                <p>Loading comments...</p>
            ) : comments.length === 0 ? (
                <>
                    <p>No comments yet</p>
                    <p>Say something to start the conversation</p>
                </>
            ) : (
                comments.map((c) => (
                    <CommentCard key={c.comment_id} comment={c} onDelete={handleCommentDelete} canDelete={true} />
                ))
            )}

            <br />

            <Typography variant="h6" sx={{ mb: 1 }}>
                Your Comment
            </Typography>

            {/* Create comment */}
            <CreateCommentForm postId={postId} onCommentCreated={handleCommentCreated} />
        </Box>
    );
}
