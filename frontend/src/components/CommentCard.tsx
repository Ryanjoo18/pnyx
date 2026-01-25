import Comment from "../types/Comment";
import { Card, CardContent, Typography, IconButton, Box } from "@mui/material";
import { FiTrash } from "react-icons/fi";
import React from "react";

type Props = {
    comment: Comment;
    onDelete: (commentId: number) => void;
    canDelete?: boolean;
};

function CommentCard({ comment, onDelete, canDelete = true }: Props) {
    const handleDelete = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (!canDelete) return;

        if (window.confirm("Delete this comment?")) {
            onDelete(comment.comment_id);
        }
    };

    return (
        <Card
            variant="outlined"
            sx={{
                position: "relative",
                mb: 1,
                borderRadius: 1,
                borderColor: "#ccc",
                "&:hover": { boxShadow: 2 },
            }}
        >
            <CardContent sx={{ padding: "12px 16px" }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    {/* Author and timestamp */}
                    <Typography variant="caption" color="text.secondary">
                        {comment.author ?? "Anonymous"} · {new Date(comment.timestamp).toLocaleString()}
                    </Typography>

                    {/* Delete button */}
                    {canDelete && (
                        <IconButton
                            size="small"
                            onClick={handleDelete}
                            sx={{
                                color: "#888",
                                "&:hover": { color: "#d32f2f", backgroundColor: "transparent" },
                                padding: 0.5,
                            }}
                        >
                            <FiTrash size={16} />
                        </IconButton>
                    )}
                </Box>

                {/* Comment content */}
                <Typography variant="body1" sx={{ mt: 0.75, whiteSpace: "pre-wrap" }}>
                    {comment.content}
                </Typography>
            </CardContent>
        </Card>
    );
}

export default CommentCard;
