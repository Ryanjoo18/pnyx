package main

import (
	"log"
	"net/http"

	"forum/internal/database"
	"forum/internal/router"
	"forum/internal/routes"
)

// main function
func main() {
	database.Connect()

	handler := routes.RegisterRoutes()
	handler = router.EnableCORS(handler)
	log.Println("Server running on :8080")
	log.Fatal(http.ListenAndServe(":8080", handler))
}
