import { createComment } from "../api/comments";
import Comment from "../types/Comment";
import { useState } from "react";
import { TextField, Button, Box } from "@mui/material";
import React from "react";

interface Props {
    postId: number;
    onCommentCreated: (comment: Comment) => void;
}

function CreateCommentForm({ postId, onCommentCreated }: Props) {
    const [content, setContent] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e?: React.FormEvent) => {
        if (e) e.preventDefault(); // prevent default form submission
        if (submitting || !content.trim()) return;

        try {
            setSubmitting(true);

            const comment = await createComment(postId, content.trim());

            onCommentCreated(comment);
            setContent("");
        } catch (err) {
            alert("Failed to create comment");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
            <TextField
                label="Add a comment"
                fullWidth
                value={content}
                onChange={(e) => setContent(e.target.value)}
                multiline
                rows={3}
                placeholder="Write a comment…"
            />
            <Button type="submit" variant="contained" sx={{ mt: 1 }} disabled={submitting || !content.trim()}>
                Post Comment
            </Button>
        </Box>
    );
}

export default CreateCommentForm;
