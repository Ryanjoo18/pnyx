import Post from "../types/Post";
import { useState } from "react";
import { TextField, Button, Box, Typography } from "@mui/material";
import React from "react";

type Props = {
    onCreate: (post: Post) => void;
};

function CreatePostForm({ onCreate }: Props) {
    const [subject, setSubject] = useState("");
    const [description, setDescription] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onCreate({ subject, description } as Post);
        setSubject("");
        setDescription("");
    };

    return (
        <Box sx={{ mb: 3 }}>
            <Typography variant="h6" gutterBottom>
                New Post
            </Typography>

            <Box
                component="form"
                onSubmit={handleSubmit}
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    width: "100%",
                }}
            >
                <TextField
                    label="Subject"
                    placeholder="Give your post a clear, descriptive subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    required
                    size="small"
                />

                <TextField
                    label="Description"
                    placeholder="Write your post here. Include any details needed for others to understand and reply."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    fullWidth
                    multiline
                    minRows={5}
                    maxRows={20}
                    required
                />

                <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
                    <Button type="submit" variant="contained" size="small">
                        Post
                    </Button>
                </Box>
            </Box>
        </Box>
    );
}

export default CreatePostForm;
