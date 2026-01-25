import Post from "../types/Post";
import { Card, CardContent, Typography, CardActionArea, IconButton } from "@mui/material";
import { Link } from "react-router-dom";
import { FiTrash } from "react-icons/fi";
import React from "react";

type Props = {
    post: Post;
    onDelete?: (postId: number) => void;
};

function PostCard({ post, onDelete }: Props) {
    const handleDelete = (e: React.MouseEvent) => {
        e.stopPropagation(); // prevent navigating to post page
        if (!onDelete) return;
        if (window.confirm("Are you sure you want to delete this post?")) {
            onDelete(post.post_id);
        }
    };

    return (
        <Card
            variant="outlined"
            sx={{
                borderTop: "1px solid #ccc",
                borderBottom: "0px",
                borderLeft: "0px",
                borderRight: "0px",
                borderRadius: 0,
                mb: 0,
                width: "100%",
                position: "relative",
            }}
        >
            {/* Delete button */}
            {onDelete && (
                <IconButton
                    size="small"
                    aria-label="delete post"
                    sx={{
                        position: "absolute",
                        top: 8,
                        right: 8,
                        zIndex: 1,
                        color: "#888",
                        "&:hover": { color: "red" },
                    }}
                    onClick={handleDelete}
                >
                    <FiTrash />
                </IconButton>
            )}

            <CardActionArea component={Link} to={`/posts/${post.post_id}`}>
                <CardContent sx={{ padding: "12px 16px" }}>
                    {/* Post subject */}
                    <Typography variant="h6" sx={{ mb: 0.5 }}>
                        {post.subject}
                    </Typography>

                    {/* Author and timestamp */}
                    <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{
                            display: "block",
                        }}
                    >
                        Posted by {post.author ?? "Anonymous"} · {new Date(post.timestamp).toLocaleString()}
                    </Typography>
                </CardContent>
            </CardActionArea>
        </Card>
    );
}

export default PostCard;
