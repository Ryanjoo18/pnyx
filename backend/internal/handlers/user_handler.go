package handlers

import (
	"context"
	"encoding/json"
	"net/http"
	"strings"

	"forum/internal/database"
	"forum/internal/models"
)

// createUserRequest defines the expected JSON payload for creating a new user.
// Example request body: { "username": "alice" }
type createUserRequest struct {
	Username string `json:"username"` // Username of the new user
}

// CreateUser handles POST requests to create a new user in the database.
// It performs the following steps:
// 1. Decodes JSON from the request body into a helper struct.
// 2. Validates that the username is non-empty.
// 3. Inserts the user into the database with a unique constraint.
// 4. Returns the created user as JSON.
//
// Expected URL: POST /users
//
// Response codes:
// - 201 Created: User successfully created.
// - 400 Bad Request: Invalid JSON or empty username.
// - 409 Conflict: Username already exists.
func CreateUser(w http.ResponseWriter, r *http.Request) {
	var req createUserRequest

	// Decode the JSON request body into the helper struct
	err := json.NewDecoder(r.Body).Decode(&req)
	if err != nil {
		// Return 400 if JSON is malformed
		http.Error(w, "Invalid JSON", http.StatusBadRequest)
		return
	}

	// Sanitize input by trimming whitespace and validate that username is not empty
	req.Username = strings.TrimSpace(req.Username)
	if req.Username == "" {
		http.Error(w, "Username cannot be empty", http.StatusBadRequest)
		return
	}

	var user models.User

	// SQL query to insert a new user and return the generated user_id and username
	query := `
		INSERT INTO users (user_name)
		VALUES ($1)
		RETURNING user_id, user_name
	`

	// Execute the query using the global database connection
	// QueryRow is used because we expect a single row to be returned
	err = database.DB.
		QueryRow(context.Background(), query, req.Username).
		Scan(&user.ID, &user.Username)

	if err != nil {
		// Caused by a UNIQUE constraint violation on username
		http.Error(w, "Username already exists", http.StatusConflict)
		return
	}

	// Set response headers and return the newly created user as JSON
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusCreated)
	json.NewEncoder(w).Encode(user)
}
