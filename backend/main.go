package main

import (
	"fmt"
	"time"

	"relayhq/config"
	"relayhq/routes"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
)

func main() {

	// =====================================
	// Load Environment
	// =====================================
	if err := godotenv.Load(); err != nil {
		panic("file .env tidak ditemukan")
	}

	// =====================================
	// Connect Database
	// =====================================
	config.ConnectDB()

	// =====================================
	// Auto Migration
	// =====================================
	if err := config.AutoMigrate(); err != nil {
		panic(err)
	}

	// =====================================
	// Gin Engine
	// =====================================
	r := gin.Default()

	// =====================================
	// Logger
	// =====================================
	r.Use(func(c *gin.Context) {
		fmt.Println("REQ:", c.Request.Method, c.Request.URL.Path)
		c.Next()
	})

	// =====================================
	// CORS
	// =====================================
	r.Use(cors.New(cors.Config{

		AllowOrigins: []string{
			"http://localhost:3000",
		},

		AllowMethods: []string{
			"GET",
			"POST",
			"PUT",
			"PATCH",
			"DELETE",
			"OPTIONS",
		},

		AllowHeaders: []string{
			"Origin",
			"Content-Type",
			"Authorization",
		},

		AllowCredentials: true,

		MaxAge: 12 * time.Hour,
	}))

	routes.SetupRoutes(r)

	// =====================================
	// Start Server
	// =====================================
	if err := r.Run(":8080"); err != nil {
		panic(err)
	}
}