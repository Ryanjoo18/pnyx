import React, { useState } from "react";
import { Container, Card, CardContent, Typography, TextField, Button, Box } from "@mui/material";

function Register() {
    const [username, setUsername] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!username.trim()) {
            alert("Username is required");
            return;
        }

        // Placeholder: backend not implemented yet
        console.log("Registering as:", username);
    };

    return (
        <Container maxWidth="sm" sx={{ mt: 8 }}>
            <Card elevation={2}>
                <CardContent>
                    <Typography variant="h4" gutterBottom>
                        Register
                    </Typography>

                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        Choose a username to create your account.
                    </Typography>

                    <Box component="form" onSubmit={handleSubmit}>
                        <TextField
                            label="Username"
                            variant="outlined"
                            fullWidth
                            required
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            sx={{ mb: 2 }}
                        />

                        <Button type="submit" variant="contained" fullWidth size="large">
                            Register
                        </Button>
                    </Box>
                </CardContent>
            </Card>
        </Container>
    );
}

export default Register;
