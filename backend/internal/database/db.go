package database

import (
	"context"
	"log"
	"os"

	"github.com/jackc/pgx/v5/pgxpool"
)

// global database connection pool
var DB *pgxpool.Pool

func Connect() {
	// Reads the database connection string
	databaseURL := os.Getenv("DATABASE_URL")

	if databaseURL == "" {
		log.Fatal("DATABASE_URL is not set")
	}

	// Opens a pool of reusable database connections
	pool, err := pgxpool.New(context.Background(), databaseURL)
	if err != nil {
		log.Fatalf("Unable to connect to database: %v\n", err)
	}

	// Verifies PostgreSQL is reachable
	// Fails early if credentials or DB are wrong
	err = pool.Ping(context.Background())
	if err != nil {
		log.Fatalf("Database ping failed: %v\n", err)
	}

	// Makes the connection available to the rest of the application
	DB = pool
	log.Println("Connected to PostgreSQL")
}
