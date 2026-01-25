import Topic from "../types/Topic";
import {
    Card,
    CardContent,
    CardActionArea,
    IconButton,
    Typography,
    Box,
    TextField,
    Button,
    Dialog,
    DialogActions,
    DialogTitle,
    DialogContent,
} from "@mui/material";
import { FiTrash, FiEdit } from "react-icons/fi";
import { useState } from "react";
import { Link } from "react-router-dom";
import React from "react";

type Props = {
    topic: Topic;
    onDelete?: (topicId: number) => void;
    onEdit?: (topicId: number, newName: string) => void;
};

function TopicCard({ topic, onDelete, onEdit }: Props) {
    const [openEdit, setOpenEdit] = useState(false);
    const [newName, setNewName] = useState(topic.topic_name);

    const handleDelete = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (onDelete && window.confirm("Are you sure you want to delete this topic?")) {
            onDelete(topic.topic_id);
        }
    };

    const handleEdit = (e: React.MouseEvent) => {
        e.stopPropagation();
        setOpenEdit(true);
    };

    const handleEditSubmit = () => {
        if (onEdit) onEdit(topic.topic_id, newName.trim());
        setOpenEdit(false);
    };

    return (
        <>
            <Card
                variant="outlined"
                sx={{
                    mb: 1,
                    borderRadius: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                }}
            >
                {/* Clickable area */}
                <CardActionArea component={Link} to={`/topics/${topic.topic_id}`}>
                    <CardContent sx={{ padding: "10px 16px" }}>
                        <Typography variant="h6">{topic.topic_name}</Typography>
                    </CardContent>
                </CardActionArea>

                {/* Buttons */}
                <Box sx={{ display: "flex", gap: 1, pr: 1 }}>
                    {onEdit && (
                        <IconButton
                            size="small"
                            aria-label="edit topic"
                            sx={{
                                color: "#888",
                                "&:hover": { color: "blue" },
                            }}
                            onClick={handleEdit}
                        >
                            <FiEdit />
                        </IconButton>
                    )}
                    {onDelete && (
                        <IconButton
                            size="small"
                            aria-label="delete topic"
                            sx={{
                                color: "#888",
                                "&:hover": { color: "red" },
                            }}
                            onClick={handleDelete}
                        >
                            <FiTrash />
                        </IconButton>
                    )}
                </Box>
            </Card>

            {/* Edit dialog */}
            <Dialog open={openEdit} onClose={() => setOpenEdit(false)}>
                <DialogTitle>Edit Topic</DialogTitle>
                <DialogContent>
                    <TextField
                        autoFocus
                        margin="dense"
                        label="New topic name"
                        type="text"
                        fullWidth
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenEdit(false)}>Cancel</Button>
                    <Button onClick={handleEditSubmit} variant="contained">
                        Save
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
}

export default TopicCard;
