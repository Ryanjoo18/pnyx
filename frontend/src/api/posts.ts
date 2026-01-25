import Post from "../types/Post";

const API_URL = "http://localhost:8080";

/**
 * Fetch all posts for a given topic.
 * Sends a GET request to /topics/{topic_id}/posts.
 *
 * @param {number} topic_id - The ID of the topic whose posts are to be retrieved
 * @returns {Promise<Post[]>} - A promise that resolves to an array of Post objects
 * @throws {Error} - If the HTTP request fails or returns a non-OK response
 */
export async function getPostsByTopic(topic_id: number): Promise<Post[]> {
    const res = await fetch(`${API_URL}/topics/${topic_id}/posts`);

    if (!res.ok) {
        throw new Error("Failed to fetch posts");
    }

    return res.json(); // Parse and return JSON array of posts
}

/**
 * Create a new post under a specific topic.
 * Sends a POST request to /topics/{topic_id}/posts with post details.
 *
 * @param {number} topic_id - The ID of the topic for the new post
 * @param {string} subject - The subject/title of the post
 * @param {string} description - The body/content of the post
 * @returns {Promise<Post>} - A promise that resolves to the created Post object
 * @throws {Error} - If the HTTP request fails or returns a non-OK response
 */
export async function createPost(topic_id: number, subject: string, description: string): Promise<Post> {
    const res = await fetch(`${API_URL}/topics/${topic_id}/posts`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json", // Send request body as JSON
        },
        body: JSON.stringify({ subject, description }), // Include post data
    });

    if (!res.ok) {
        throw new Error("Failed to create post");
    }

    return res.json(); // Return the newly created post
}

/**
 * Delete a post by its ID.
 * Sends a DELETE request to /posts/{post_id}.
 *
 * @param {number} post_id - The ID of the post to delete
 * @returns {Promise<void>} - Resolves when deletion is successful
 * @throws {Error} - If the HTTP request fails or returns a non-OK response
 */
export async function deletePost(post_id: number): Promise<void> {
    const res = await fetch(`${API_URL}/posts/${post_id}`, {
        method: "DELETE",
    });

    if (!res.ok) {
        throw new Error("Failed to delete post");
    }
}

/**
 * Fetch a single post by its ID.
 * Sends a GET request to /posts/{post_id}.
 *
 * @param {string} post_id - The ID of the post to retrieve
 * @returns {Promise<Post>} - A promise that resolves to the Post object
 * @throws {Error} - If the HTTP request fails or returns a non-OK response
 */
export async function getPostById(post_id: string): Promise<Post> {
    const res = await fetch(`${API_URL}/posts/${post_id}`);

    if (!res.ok) {
        throw new Error("Failed to fetch post");
    }

    return res.json(); // Parse and return the post object
}
