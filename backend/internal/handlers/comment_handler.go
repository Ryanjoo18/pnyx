package handlers

import (
	"encoding/json"
	"net/http"
	"strconv"
	"strings"

	"forum/internal/database"
	"forum/internal/models"
)

// CreateComment handles the creation of a new comment for a given post.
// Expected URL format: POST /posts/{post_id}/comments
func CreateComment(w http.ResponseWriter, r *http.Request) {

	// Split the URL path into components after trimming leading/trailing slashes.
	// Example: "/posts/3/comments" -> ["posts", "3", "comments"]
	parts := strings.Split(strings.Trim(r.URL.Path, "/"), "/")

	// Validate the URL structure strictly.
	// The path must have exactly 3 components and follow:
	// posts/{id}/comments
	if len(parts) != 3 || parts[0] != "posts" || parts[2] != "comments" {
		http.Error(w, "Invalid path", http.StatusBadRequest)
		return
	}

	// Convert the post ID from string to integer
	postID, err := strconv.Atoi(parts[1])
	if err != nil {
		http.Error(w, "Invalid post ID", http.StatusBadRequest)
		return
	}

	// Define a temporary struct to decode the JSON request body.
	// Expected JSON format: { "content": "some text" }
	var input struct {
		Content string `json:"content"`
	}

	// Decode JSON request body into the input struct
	if err := json.NewDecoder(r.Body).Decode(&input); err != nil {
		http.Error(w, "Invalid JSON", http.StatusBadRequest)
		return
	}

	// Validate that the comment content is not empty or whitespace
	if strings.TrimSpace(input.Content) == "" {
		http.Error(w, "Content is required", http.StatusBadRequest)
		return
	}

	// Declare a Comment model to store the returned database values
	var comment models.Comment

	// Insert the new comment into the database.
	// The author_id is currently hardcoded as 1 (likely a placeholder).
	// The query returns the generated comment_id and timestamp.
	err = database.DB.QueryRow(
		r.Context(),
		`INSERT INTO comments (post_id, author_id, content)
         VALUES ($1, $2, $3)
         RETURNING comment_id, timestamp`,
		postID,
		1,
		input.Content,
	).Scan(&comment.ID, &comment.Timestamp)

	// Handle database insertion failure
	if err != nil {
		http.Error(w, "Failed to create comment", http.StatusInternalServerError)
		return
	}

	// Populate remaining fields of the Comment struct manually
	comment.PostID = postID
	comment.Author = "Anonymous" // Hardcoded author name
	comment.Content = input.Content

	// Set response headers and status code for successful creation
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusCreated)

	// Encode the created comment as JSON and send it in the response body
	json.NewEncoder(w).Encode(comment)
}

// GetCommentsByPost retrieves all comments associated with a specific post.
// Expected URL format: GET /posts/{id}/comments
func GetCommentsByPost(w http.ResponseWriter, r *http.Request) {

	// Split the URL path by "/" without trimming.
	// Example: "/posts/3/comments" -> ["", "posts", "3", "comments"]
	parts := strings.Split(r.URL.Path, "/")

	// Basic validation to ensure the post ID exists in the path
	if len(parts) < 4 {
		http.Error(w, "Invalid path", http.StatusBadRequest)
		return
	}

	// Extract and convert the post ID from the URL
	postID, err := strconv.Atoi(parts[2])
	if err != nil {
		http.Error(w, "Invalid post ID", http.StatusBadRequest)
		return
	}

	// Query the database for all comments belonging to the given post.
	// Joins the users table to retrieve the author's username.
	rows, err := database.DB.Query(
		r.Context(),
		`SELECT c.comment_id, c.post_id, u.user_name AS author, c.content
         FROM comments c
         JOIN users u ON c.author_id = u.user_id
         WHERE c.post_id = $1
         ORDER BY c.comment_id ASC`,
		postID,
	)
	if err != nil {
		http.Error(w, "Failed to fetch comments", http.StatusInternalServerError)
		return
	}
	defer rows.Close() // Ensure rows are closed to prevent resource leaks

	// Slice to store all retrieved comments
	comments := []models.Comment{}

	// Iterate through each row returned by the query
	for rows.Next() {
		var c models.Comment

		// Scan the row columns into the Comment struct fields
		if err := rows.Scan(&c.ID, &c.PostID, &c.Author, &c.Content); err != nil {
			http.Error(w, "Scan error", http.StatusInternalServerError)
			return
		}

		// Append the comment to the result slice
		comments = append(comments, c)
	}

	// Set response headers and encode comments as JSON
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(comments)
}

// DeleteComment deletes a single comment by its ID.
// Expected URL format: DELETE /comments/{comment_id}
func DeleteComment(w http.ResponseWriter, r *http.Request) {

	// Split the URL path
	// Example: "/comments/12" -> ["", "comments", "12"]
	parts := strings.Split(r.URL.Path, "/")

	// Validate URL structure
	if len(parts) < 3 {
		http.Error(w, "Invalid path", http.StatusBadRequest)
		return
	}

	// Convert the comment ID to an integer
	commentID, err := strconv.Atoi(parts[2])
	if err != nil {
		http.Error(w, "Invalid comment ID", http.StatusBadRequest)
		return
	}

	// Execute the DELETE statement on the database
	result, err := database.DB.Exec(
		r.Context(),
		`DELETE FROM comments
		 WHERE comment_id = $1`,
		commentID,
	)
	if err != nil {
		http.Error(w, "Failed to delete comment", http.StatusInternalServerError)
		return
	}

	// Check how many rows were affected by the delete operation
	rowsAffected := result.RowsAffected()

	// If no rows were deleted, the comment does not exist
	if rowsAffected == 0 {
		http.Error(w, "Comment not found", http.StatusNotFound)
		return
	}

	// Successful deletion: respond with 204 No Content
	w.WriteHeader(http.StatusNoContent)
}
