package routes

import (
	"relayhq/controllers"
	"relayhq/middleware"

	"github.com/gin-gonic/gin"
)

func SetupRoutes(router *gin.Engine) {

	api := router.Group("/api")

	// ==========================
	// Public Routes
	// ==========================

	api.POST("/login", controllers.Login)

	// ==========================
	// Protected Routes
	// ==========================

	auth := api.Group("/")

	auth.Use(middleware.AuthMiddleware())

	auth.GET("/me", controllers.Me)
	auth.POST("/logout", controllers.Logout)
	AccountRoutes(auth)
}