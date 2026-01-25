package routes

import (
	"net/http"
	"strings"

	"forum/internal/handlers"
)

// RegisterRoutes sets up all HTTP routes for the forum application
// using a standard http.ServeMux. Each route delegates to the appropriate
// handler in the handlers package. This centralizes all routing logic.
//
// The returned http.Handler can be used as the main handler in http.ListenAndServe.
func RegisterRoutes() http.Handler {
	mux := http.NewServeMux()

	// -----------------------
	// Users
	// -----------------------
	// POST /users -> Create a new user
	mux.HandleFunc("/users", func(w http.ResponseWriter, r *http.Request) {
		if r.Method == http.MethodPost {
			handlers.CreateUser(w, r)
			return
		}
		// Reject any unsupported HTTP methods
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
	})

	// -----------------------
	// Topics collection (no ID)
	// -----------------------
	// GET /topics -> Retrieve all topics
	// POST /topics -> Create a new topic
	mux.HandleFunc("/topics", func(w http.ResponseWriter, r *http.Request) {
		switch r.Method {
		case http.MethodGet:
			handlers.GetTopics(w, r)
		case http.MethodPost:
			handlers.CreateTopic(w, r)
		default:
			http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		}
	})

	// -----------------------
	// Topics with ID
	// -----------------------
	// Handles routes like:
	// - GET /topics/{id} -> get single topic
	// - DELETE /topics/{id} -> delete topic
	// - PATCH /topics/{id} -> update topic
	// - GET /topics/{id}/posts -> get all posts in a topic
	// - POST /topics/{id}/posts -> create a new post under topic
	mux.HandleFunc("/topics/", func(w http.ResponseWriter, r *http.Request) {
		// Split URL path into components after trimming leading/trailing slashes
		parts := strings.Split(strings.Trim(r.URL.Path, "/"), "/")

		// /topics/{id}/posts
		if len(parts) == 3 && parts[0] == "topics" && parts[2] == "posts" {
			switch r.Method {
			case http.MethodGet:
				handlers.GetPostsByTopic(w, r)
			case http.MethodPost:
				handlers.CreatePost(w, r)
			default:
				http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
			}
			return
		}

		// /topics/{id} (single topic)
		if len(parts) == 2 && parts[0] == "topics" {
			switch r.Method {
			case http.MethodGet:
				handlers.GetTopicByID(w, r)
			case http.MethodDelete:
				handlers.DeleteTopic(w, r)
			case http.MethodPatch:
				handlers.UpdateTopic(w, r)
			default:
				http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
			}
			return
		}

		// If URL does not match any of the above patterns
		http.Error(w, "Not found", http.StatusNotFound)
	})

	// -----------------------
	// Posts and comments
	// -----------------------
	// Handles routes like:
	// - GET /posts/{id} -> get a single post
	// - DELETE /posts/{id} -> delete a post
	// - GET /posts/{id}/comments -> get all comments for a post
	// - POST /posts/{id}/comments -> create a comment on a post
	mux.HandleFunc("/posts/", func(w http.ResponseWriter, r *http.Request) {
		path := strings.Trim(r.URL.Path, "/")
		parts := strings.Split(path, "/")

		// /posts/{id}/comments
		if len(parts) == 3 && parts[0] == "posts" && parts[2] == "comments" {
			switch r.Method {
			case http.MethodGet:
				handlers.GetCommentsByPost(w, r)
			case http.MethodPost:
				handlers.CreateComment(w, r)
			default:
				http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
			}
			return
		}

		// /posts/{id}
		if len(parts) == 2 && parts[0] == "posts" {
			switch r.Method {
			case http.MethodGet:
				handlers.GetPostByID(w, r)
			case http.MethodDelete:
				handlers.DeletePost(w, r)
			default:
				http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
			}
			return
		}

		// If URL does not match known post patterns
		http.Error(w, "Not found", http.StatusNotFound)
	})

	// -----------------------
	// DELETE /comments/{comment_id}
	// -----------------------
	// Handles deletion of individual comments
	mux.HandleFunc("/comments/", func(w http.ResponseWriter, r *http.Request) {
		if r.Method == http.MethodDelete {
			handlers.DeleteComment(w, r)
			return
		}
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
	})

	// Return the configured HTTP mux
	return mux
}
