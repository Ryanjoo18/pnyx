import { Link } from "react-router-dom";
import { Box, Typography, Button, Divider } from "@mui/material";
import { MdOutlineChat } from "react-icons/md";
import React from "react";

function Home() {
    return (
        <div className="home">
            <Box sx={{ mx: "auto", mt: 6 }}>
                {/* Name of web forum */}
                <Typography variant="h3" gutterBottom>
                    Pnyx
                </Typography>

                {/* Description of web forum */}
                <Typography variant="h6" color="text.secondary" sx={{ mb: 3 }}>
                    A discussion forum for asking questions, sharing ideas, and learning together.
                </Typography>

                {/* Login and register buttons */}
                <Box sx={{ mb: 4 }}>
                    <Typography variant="body1" sx={{ mb: 1 }}>
                        If you are a returning user, please log in to continue the discussion.
                    </Typography>
                    <Typography variant="body1">
                        New here? Create an account to ask questions and contribute answers.
                    </Typography>
                </Box>

                <Box sx={{ display: "flex", gap: 2 }}>
                    <Button variant="contained" component={Link} to="/login">
                        Login
                    </Button>

                    <Button variant="outlined" component={Link} to="/register">
                        Register
                    </Button>
                </Box>

                <Divider sx={{ my: 4 }} />

                {/* Steps to navigate the web forum */}
                <Typography variant="h5" sx={{ mt: 4, mb: 2 }}>
                    Navigating Pnyx
                </Typography>

                <Box component="ul" sx={{ pl: 3, mb: 4 }}>
                    <li>
                        Click on the <MdOutlineChat /> icon in the navigation bar to see a list of topics. Browse topics
                        to find posts of interest. Use the “CREATE” button to create a new topic.
                    </li>
                    <li>
                        Click on a topic to view posts related to the topic. Use the “POST” button to create a new post.
                    </li>
                    <li>
                        Click on a post to read the full discussion and comments. Add comments to contribute your
                        thoughts or answers. Edit your posts or comments if you need to clarify or update them.
                    </li>
                </Box>
            </Box>
        </div>
    );
}

export default Home;
