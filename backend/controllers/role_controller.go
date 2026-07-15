package controllers

import (
	"net/http"
	"strconv"

	"relayhq/config"
	"relayhq/models"
	"relayhq/dto"
	"relayhq/utils"

	"github.com/gin-gonic/gin"
)

func CreateRoles(c *gin.Context) {
	var req models.CreateRolesRequest

	if err := c.ShouldBind(&req); err != nil {
		utils.Error(
			c,
			http.StatusBadRequest,
			err.Error(),
		)
		return
	}

	var count int64

	config.DB.
		Model(&models.Roles{}).
		Where("name = ?", req.Name).
		Count(&count)

	if count > 0 {
		utils.Error(
			c,
			http.StatusBadRequest,
			"Role's Name Already Exist",
		)
		return
	}

	role := models.Roles{
		Name: req.Name,
		Description: req.Description,
		Status: req.Status,
	}

	// save role
	result := config.DB.Create(&role)

	if result.Error != nil {
		utils.Error(
			c,
			http.StatusInternalServerError,
			result.Error.Error(),
		)
		return
	}

	utils.Success(
		c,
		http.StatusCreated,
		"Role added successfully",
		role,
	)
}

func GetRoles(c *gin.Context) {

	page, _ := strconv.Atoi(c.DefaultQuery("page", "1"))
	limit, _ := strconv.Atoi(c.DefaultQuery("limit", "2"))
	sortBy := c.DefaultQuery("sortBy", "id")
	sortOrder := c.DefaultQuery("sortOrder", "asc")

	allowedSort := map[string]bool{
		"id": true,
		"name": true,
		"description": true,
		"status": true,
	}

	if !allowedSort[sortBy] {
		sortBy = "id"
	}

	if sortOrder != "asc" && sortOrder != "desc" {
		sortOrder = "asc"
	}

	search := c.Query("search")
	status := c.Query("status")

	offset := (page - 1) * limit

	db := config.DB.Model(&models.Roles{})

	// Search
	if search != "" {
		db = db.Where(
			"name ILIKE ? OR description ILIKE ?",
			"%"+search+"%",
			"%"+search+"%",
		)
	}

	// Filter status
	if status != "" && status != "All" {
		db = db.Where("status = ?", status)
	}

	db = db.Order(sortBy + " " + sortOrder)

	// Hitung total data setelah filter
	var total int64
	db.Count(&total)

	// Ambil data sesuai halaman
	var roles []models.Roles

	if err := db.
		Limit(limit).
		Offset(offset).
		Find(&roles).Error; err != nil {

		c.JSON(http.StatusInternalServerError, gin.H{
			"message": err.Error(),
		})
		return
	}

	var response []dto.RoleResponse

	for _, user := range roles {
		response = append(response, dto.RoleResponse{
			ID:    user.ID,
			Name:  user.Name,
			Description: user.Description,
			Status: user.Status,
		})
	}

	c.JSON(http.StatusOK, gin.H{
		"data":  response,
		"page":  page,
		"limit": limit,
		"total": total,
	})
}

func UpdateRole(c *gin.Context) {

    id := c.Param("id")

    var req models.CreateRolesRequest

    if err := c.ShouldBindJSON(&req); err != nil {
        utils.Error(c, http.StatusBadRequest, err.Error())
        return
    }

    var role models.Roles

    if err := config.DB.First(&role, id).Error; err != nil {
        utils.Error(c, http.StatusNotFound, "Role not found")
        return
    }

    role.Name = req.Name
    role.Description = req.Description
    role.Status = req.Status

    if err := config.DB.Save(&role).Error; err != nil {
        utils.Error(c, http.StatusInternalServerError, err.Error())
        return
    }

    utils.Success(c, http.StatusOK, "Role updated", role)
}

func DeleteRole(c *gin.Context) {

    id := c.Param("id")

    result := config.DB.Delete(&models.Roles{}, "id = ?", id)

	if result.RowsAffected == 0 {

		utils.Error(
			c,
			http.StatusNotFound,
			"Role not found",
		)

		return
	}

	if result.Error != nil {

		utils.Error(
			c,
			http.StatusInternalServerError,
			result.Error.Error(),
		)

		return
	}

	utils.Success(
		c,
		http.StatusOK,
		"Role deleted successfully",
		nil,
	)
}