import Topic from "../types/Topic";
import "../css/App.css";
import { createTopic } from "../api/topics";
import React from "react";
import { useState } from "react";
import { Button, TextField, Stack } from "@mui/material";

type Props = {
    onTopicCreated: (topic: Topic) => void;
};

function CreateTopicForm({ onTopicCreated }: Props) {
    const [name, setName] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (name.trim() === "") {
            setError("Topic name cannot be empty");
            return;
        }

        try {
            setLoading(true);
            setError(null);

            const newTopic = await createTopic(name);
            onTopicCreated(newTopic);
            setName("");
        } catch (err) {
            setError((err as Error).message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <Stack spacing={2} direction="row">
                <TextField
                    label="New topic"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    size="small"
                    placeholder="Come up with a new topic!"
                />
                <Button type="submit" variant="contained" disabled={loading}>
                    Create
                </Button>
            </Stack>

            {error && <p style={{ color: "red" }}>{error}</p>}
        </form>
    );
}

export default CreateTopicForm;
