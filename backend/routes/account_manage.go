package routes

import (
	"relayhq/controllers"
	"github.com/gin-gonic/gin"
)

func AccountRoutes(rg *gin.RouterGroup) {
	rg.GET("/users", controllers.GetUsers)
	rg.POST("/users", controllers.CreateUser)
	// rg.PUT("/users/:id", controllers.UpdateUser)
	// rg.DELETE("/users/:id", controllers.DeleteUser)
	rg.POST("/roles", controllers.CreateRoles)
	rg.GET("/roles", controllers.GetRoles)
	rg.PUT("/roles/:id", controllers.UpdateRole)
	rg.DELETE("/roles/:id", controllers.DeleteRole)
}