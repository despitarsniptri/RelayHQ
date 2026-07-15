package controllers

import (
	"net/http"
	"strconv"
	"os"

	"relayhq/config"
	"relayhq/models"
	"relayhq/dto"
	"relayhq/services"
	"relayhq/utils"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/bcrypt"
)

func CreateUser(c *gin.Context) {
	var req models.CreateUserRequest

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
		Model(&models.User{}).
		Where("email = ?", req.Email).
		Count(&count)

	if count > 0 {
		utils.Error(
			c,
			http.StatusBadRequest,
			"User's Email Already Exist",
		)
		return
	}

	file, err := c.FormFile("avatar")
	if err != nil {
		utils.Error(
			c,
			http.StatusBadRequest,
			"Please upload user's profile picture first",
		)
		return
	}

	// hash password
	hashedPassword, err := bcrypt.GenerateFromPassword(
		// []byte(user.Password),
		[]byte("123456"),
		bcrypt.DefaultCost,
	)

	if err != nil {
		utils.Error(
			c,
			http.StatusInternalServerError,
			"Gagal hash password",
		)
		return
	}

	// user.Password = string(hashedPassword)

	tempPath := "./tmp/" + file.Filename
	if err := c.SaveUploadedFile(file, tempPath); err != nil {
		utils.Error(
			c,
			http.StatusInternalServerError,
			err.Error(),
		)
		return
	}

	avatarURL, err := services.UploadFile(tempPath, "avatars/")
	if err != nil {
		os.Remove(tempPath)
		utils.Error(
			c,
			http.StatusInternalServerError,
			err.Error(),
		)
		return
	}

	user := models.User{
		Name: req.Name,
		Email: req.Email,
		Password: string(hashedPassword),
		Role: req.Role,
		Status: req.Status,
		Avatar: avatarURL,
	}

	// save user
	result := config.DB.Create(&user)

	os.Remove(tempPath)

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
		"User berhasil dibuat",
		user,
	)
}

func GetUsers(c *gin.Context) {

	page, _ := strconv.Atoi(c.DefaultQuery("page", "1"))
	limit, _ := strconv.Atoi(c.DefaultQuery("limit", "2"))

	search := c.Query("search")
	role := c.Query("role")

	offset := (page - 1) * limit

	db := config.DB.Model(&models.User{})

	// Search
	if search != "" {
		db = db.Where(
			"name ILIKE ? OR email ILIKE ?",
			"%"+search+"%",
			"%"+search+"%",
		)
	}

	// Filter role
	if role != "" && role != "All" {
		db = db.Where("role = ?", role)
	}

	// Hitung total data setelah filter
	var total int64
	db.Count(&total)

	// Ambil data sesuai halaman
	var users []models.User

	if err := db.
		Limit(limit).
		Offset(offset).
		Find(&users).Error; err != nil {

		c.JSON(http.StatusInternalServerError, gin.H{
			"message": err.Error(),
		})
		return
	}

	var response []dto.UserResponse

	for _, user := range users {
		response = append(response, dto.UserResponse{
			ID:    user.ID,
			Name:  user.Name,
			Email: user.Email,
			Role:  user.Role,
			Avatar:  user.Avatar,
		})
	}

	c.JSON(http.StatusOK, gin.H{
		"data":  response,
		"page":  page,
		"limit": limit,
		"total": total,
	})
}