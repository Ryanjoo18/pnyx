package handlers

import (
	"context"
	"encoding/json"
	"net/http"
	"strconv"
	"strings"
	"time"

	"forum/internal/database"
	"forum/internal/models"
)

// GetPostsByTopic retrieves all posts for a given topic ID.
// Expected URL format: GET /topics/{topic_id}/posts
func GetPostsByTopic(w http.ResponseWriter, r *http.Request) {
	// Split URL path into components
	// Example: "/topics/2/posts" -> ["", "topics", "2", "posts"]
	parts := strings.Split(r.URL.Path, "/")

	// Basic validation of path length
	if len(parts) != 4 {
		http.Error(w, "invalid path", http.StatusBadRequest)
		return
	}

	// Convert topic ID from string to integer
	topicID, err := strconv.Atoi(parts[2])
	if err != nil {
		http.Error(w, "invalid topic id", http.StatusBadRequest)
		return
	}

	// Query database for all posts under the given topic, joining with users to get author names
	rows, err := database.DB.Query(
		r.Context(),
		`SELECT p.post_id, p.topic_id, u.user_name, p.subject, p.description, p.timestamp
		 FROM posts p
		 JOIN users u ON p.author_id = u.user_id
		 WHERE p.topic_id = $1
		 ORDER BY p.timestamp DESC`, // Most recent posts first
		topicID,
	)
	if err != nil {
		http.Error(w, "failed to fetch posts", http.StatusInternalServerError)
		return
	}
	defer rows.Close() // Ensure rows are closed to avoid resource leaks

	// Slice to hold retrieved posts
	posts := []models.Post{}

	// Iterate through each row and scan data into Post structs
	for rows.Next() {
		var p models.Post
		if err := rows.Scan(&p.ID, &p.TopicID, &p.Author, &p.Subject, &p.Description, &p.CreatedAt); err != nil {
			http.Error(w, "scan error", http.StatusInternalServerError)
			return
		}
		posts = append(posts, p)
	}

	// Set response headers and return posts as JSON
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(posts)
}

// CreatePost inserts a new post under a topic.
// Expected URL format: POST /topics/{topic_id}/posts
func CreatePost(w http.ResponseWriter, r *http.Request) {
	// Split URL path and validate length
	parts := strings.Split(r.URL.Path, "/")
	if len(parts) < 4 {
		http.Error(w, "Invalid path", http.StatusBadRequest)
		return
	}

	// Convert topic ID from string to int
	topicID, err := strconv.Atoi(parts[2])
	if err != nil {
		http.Error(w, "Invalid topic ID", http.StatusBadRequest)
		return
	}

	// Define struct to parse JSON request body
	var input struct {
		Subject     string `json:"subject"`
		Description string `json:"description"`
	}

	// Decode JSON body into input struct
	if err := json.NewDecoder(r.Body).Decode(&input); err != nil {
		http.Error(w, "Invalid JSON", http.StatusBadRequest)
		return
	}

	// Validate that subject is not empty
	if strings.TrimSpace(input.Subject) == "" {
		http.Error(w, "Subject is required", http.StatusBadRequest)
		return
	}

	// Currently, author is hardcoded for simplicity
	const defaultAuthorID = 1

	var postID int
	var timestamp time.Time

	// Insert new post into the database and return the generated ID and timestamp
	err = database.DB.QueryRow(
		r.Context(),
		`INSERT INTO posts (topic_id, author_id, subject, description)
		 VALUES ($1, $2, $3, $4)
		 RETURNING post_id, timestamp`,
		topicID,
		defaultAuthorID,
		input.Subject,
		input.Description,
	).Scan(&postID, &timestamp)
	if err != nil {
		http.Error(w, "Failed to create post", http.StatusInternalServerError)
		return
	}

	// Build the Post struct to return in the response
	post := models.Post{
		ID:          postID,
		TopicID:     topicID,
		Author:      "admin", // hardcoded for now
		Subject:     input.Subject,
		Description: input.Description,
		CreatedAt:   timestamp,
	}

	// Set headers and return JSON response with 201 Created
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusCreated)
	json.NewEncoder(w).Encode(post)
}

// DeletePost removes a post by its ID.
// Expected URL format: DELETE /posts/{post_id}
func DeletePost(w http.ResponseWriter, r *http.Request) {
	// Split URL path and validate
	parts := strings.Split(r.URL.Path, "/")
	if len(parts) < 3 {
		http.Error(w, "Invalid path", http.StatusBadRequest)
		return
	}

	// Convert post ID from string to int
	postID, err := strconv.Atoi(parts[2])
	if err != nil {
		http.Error(w, "Invalid post ID", http.StatusBadRequest)
		return
	}

	// Execute DELETE query
	_, err = database.DB.Exec(context.Background(),
		"DELETE FROM posts WHERE post_id=$1",
		postID,
	)
	if err != nil {
		http.Error(w, "Failed to delete post", http.StatusInternalServerError)
		return
	}

	// Respond with 204 No Content on success
	w.WriteHeader(http.StatusNoContent)
}

// GetPostByID retrieves a single post along with its author name.
// Expected URL format: GET /posts/{post_id}
func GetPostByID(w http.ResponseWriter, r *http.Request) {
	// Split URL path and validate
	parts := strings.Split(r.URL.Path, "/")
	if len(parts) < 3 {
		http.Error(w, "Invalid post ID", http.StatusBadRequest)
		return
	}

	// Convert post ID from string to int
	id, err := strconv.Atoi(parts[2])
	if err != nil {
		http.Error(w, "Invalid post ID", http.StatusBadRequest)
		return
	}

	// Query database for the post and join with users to get author name
	var post models.Post
	err = database.DB.QueryRow(
		context.Background(),
		`SELECT p.post_id, p.topic_id, u.user_name, p.subject, p.description, p.timestamp
		 FROM posts p
		 JOIN users u ON p.author_id = u.user_id
		 WHERE p.post_id = $1`,
		id,
	).Scan(&post.ID, &post.TopicID, &post.Author, &post.Subject, &post.Description, &post.CreatedAt)

	// Handle case where post is not found
	if err != nil {
		http.Error(w, "Post not found", http.StatusNotFound)
		return
	}

	// Return post as JSON
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(post)
}
