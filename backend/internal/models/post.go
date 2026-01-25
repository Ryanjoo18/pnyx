package models

import (
	"time"
)

type Post struct {
	ID          int       `json:"post_id"`
	TopicID     int       `json:"topic_id"`
	Author      string    `json:"author"`
	Subject     string    `json:"subject"`
	Description string    `json:"description"`
	CreatedAt   time.Time `json:"timestamp"`
}
