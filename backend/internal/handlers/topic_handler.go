package handlers

import (
	"context"
	"encoding/json"
	"net/http"
	"strconv"
	"strings"

	"forum/internal/database"
	"forum/internal/models"
)

// Request struct for creating a topic
type createTopicRequest struct {
	Name string `json:"name"` // Topic name from JSON body
}

// CreateTopic handles creating a new topic
// Expected URL: POST /topics
func CreateTopic(w http.ResponseWriter, r *http.Request) {
	var req createTopicRequest

	// Decode JSON request body into struct
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, "Invalid JSON", http.StatusBadRequest)
		return
	}

	// Trim whitespace and validate non-empty topic name
	req.Name = strings.TrimSpace(req.Name)
	if req.Name == "" {
		http.Error(w, "Topic name cannot be empty", http.StatusBadRequest)
		return
	}

	var topic models.Topic

	// SQL query to insert new topic and return its ID and name
	query := `
		INSERT INTO topics (topic_name)
		VALUES ($1)
		RETURNING topic_id, topic_name
	`

	// Execute query and scan returned values into Topic struct
	err := database.DB.
		QueryRow(r.Context(), query, req.Name).
		Scan(&topic.ID, &topic.Name)
	if err != nil {
		http.Error(w, "Failed to create topic", http.StatusInternalServerError)
		return
	}

	// Return created topic as JSON with 201 Created
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusCreated)
	json.NewEncoder(w).Encode(topic)
}

// GetTopics retrieves all topics
// Expected URL: GET /topics
func GetTopics(w http.ResponseWriter, r *http.Request) {
	// Query all topics ordered by ID
	rows, err := database.DB.Query(
		r.Context(),
		`SELECT topic_id, topic_name 
		FROM topics 
		ORDER BY topic_id ASC`,
	)
	if err != nil {
		http.Error(w, "Failed to fetch topics", http.StatusInternalServerError)
		return
	}
	defer rows.Close() // Ensure resources are released

	var topics []models.Topic

	// Iterate over rows and scan each into Topic struct
	for rows.Next() {
		var t models.Topic
		if err := rows.Scan(&t.ID, &t.Name); err != nil {
			http.Error(w, "Failed to read topic", http.StatusInternalServerError)
			return
		}
		topics = append(topics, t)
	}

	// Return list of topics as JSON
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(topics)
}

// DeleteTopic deletes a topic by ID
// Expected URL: DELETE /topics/{id}
func DeleteTopic(w http.ResponseWriter, r *http.Request) {
	// Parse topic ID from URL path
	parts := strings.Split(r.URL.Path, "/")
	if len(parts) < 3 {
		http.Error(w, "Invalid topic ID", http.StatusBadRequest)
		return
	}

	id, err := strconv.ParseInt(parts[2], 10, 64)
	if err != nil {
		http.Error(w, "Invalid topic ID", http.StatusBadRequest)
		return
	}

	// Execute DELETE query
	_, err = database.DB.Exec(
		context.Background(),
		`DELETE FROM topics 
		WHERE topic_id = $1`,
		id,
	)
	if err != nil {
		http.Error(w, "Failed to delete topic", http.StatusInternalServerError)
		return
	}

	// Successful deletion: 204 No Content
	w.WriteHeader(http.StatusNoContent)
}

// GetTopicByID retrieves a single topic by its ID
// Expected URL: GET /topics/{id}
func GetTopicByID(w http.ResponseWriter, r *http.Request) {
	// Parse topic ID from URL
	parts := strings.Split(r.URL.Path, "/")
	if len(parts) < 3 {
		http.Error(w, "Invalid topic ID", http.StatusBadRequest)
		return
	}

	id, err := strconv.ParseInt(parts[2], 10, 64)
	if err != nil {
		http.Error(w, "Invalid topic ID", http.StatusBadRequest)
		return
	}

	var topic models.Topic

	// Query topic by ID
	err = database.DB.QueryRow(
		context.Background(),
		`SELECT topic_id, topic_name 
		FROM topics
		WHERE topic_id=$1`,
		id,
	).Scan(&topic.ID, &topic.Name)
	if err != nil {
		http.Error(w, "Topic not found", http.StatusNotFound)
		return
	}

	// Return topic as JSON
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(topic)
}

// UpdateTopic updates a topic's name by ID
// Expected URL: PUT /topics/{id}
func UpdateTopic(w http.ResponseWriter, r *http.Request) {
	// Parse topic ID from URL path
	parts := strings.Split(strings.Trim(r.URL.Path, "/"), "/")
	if len(parts) < 2 {
		http.Error(w, "Invalid path", http.StatusBadRequest)
		return
	}

	topicID, err := strconv.ParseInt(parts[1], 10, 64)
	if err != nil {
		http.Error(w, "Invalid topic ID", http.StatusBadRequest)
		return
	}

	// Decode JSON body containing new topic name
	var input struct {
		Name string `json:"name"`
	}

	if err := json.NewDecoder(r.Body).Decode(&input); err != nil {
		http.Error(w, "Invalid JSON", http.StatusBadRequest)
		return
	}

	// Validate non-empty name
	if strings.TrimSpace(input.Name) == "" {
		http.Error(w, "Name is required", http.StatusBadRequest)
		return
	}

	var topic models.Topic

	// Update topic name and return updated row
	err = database.DB.QueryRow(
		context.Background(),
		`UPDATE topics 
		SET topic_name=$1 
		WHERE topic_id=$2 
		RETURNING topic_id, topic_name`,
		input.Name,
		topicID,
	).Scan(&topic.ID, &topic.Name)
	if err != nil {
		http.Error(w, "Failed to update topic", http.StatusInternalServerError)
		return
	}

	// Return updated topic as JSON
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(topic)
}
