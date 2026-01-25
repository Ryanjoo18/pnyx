import Comment from "../types/Comment";

const API_URL = "http://localhost:8080";

/**
 * Fetch all comments for a specific post.
 * Sends a GET request to /posts/{postId}/comments.
 *
 * @param {number} postId - The ID of the post to retrieve comments for
 * @returns {Promise<Comment[]>} - A promise that resolves to an array of Comment objects
 * @throws {Error} - If the HTTP request fails or returns a non-OK response
 */
export async function getCommentsByPost(postId: number): Promise<Comment[]> {
    const res = await fetch(`${API_URL}/posts/${postId}/comments`);

    if (!res.ok) throw new Error("Failed to fetch comments");

    return res.json(); // Parse and return JSON array of comments
}

/**
 * Create a new comment for a specific post.
 * Sends a POST request to /posts/{postId}/comments with the comment content.
 *
 * @param {number} postId - The ID of the post to comment on
 * @param {string} content - The content of the comment
 * @returns {Promise<Comment>} - A promise that resolves to the created Comment object
 * @throws {Error} - If the HTTP request fails or returns a non-OK response
 */
export async function createComment(postId: number, content: string): Promise<Comment> {
    const res = await fetch(`${API_URL}/posts/${postId}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" }, // Send request body as JSON
        body: JSON.stringify({ content }), // Include comment content
    });

    if (!res.ok) throw new Error("Failed to create comment");

    return res.json(); // Return the newly created comment as JSON
}

/**
 * Delete a comment by its ID.
 * Sends a DELETE request to /comments/{commentId}.
 *
 * @param {number} commentId - The ID of the comment to delete
 * @returns {Promise<void>} - Resolves when deletion is successful
 * @throws {Error} - If the HTTP request fails or returns a non-OK response
 */
export async function deleteComment(commentId: number): Promise<void> {
    const res = await fetch(`${API_URL}/comments/${commentId}`, { method: "DELETE" });

    if (!res.ok) throw new Error("Failed to delete comment");
}
