import React, { useState } from "react";
import { Container, Card, CardContent, Typography, TextField, Button, Box } from "@mui/material";

function Login() {
    const [username, setUsername] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!username.trim()) {
            alert("Username is required");
            return;
        }

        // Placeholder: backend not implemented yet
        console.log("Logging in as:", username);
    };

    return (
        <Container maxWidth="sm" sx={{ mt: 8 }}>
            <Card elevation={2}>
                <CardContent>
                    <Typography variant="h4" gutterBottom>
                        Login
                    </Typography>

                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        Enter your username to continue.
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
                            Login
                        </Button>
                    </Box>
                </CardContent>
            </Card>
        </Container>
    );
}

export default Login;
