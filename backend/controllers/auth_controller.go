package controllers

import (
	"net/http"

	"relayhq/config"
	"relayhq/models"
	"relayhq/utils"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/bcrypt"
)

func Login(c *gin.Context) {

	var req models.LoginRequest
	var user models.User

	// Bind JSON
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"success": false,
			"message": "Request tidak valid",
		})
		return
	}

	// Cari user berdasarkan email
	err := config.DB.
		Where("email = ?", req.Email).
		First(&user).Error

	if err != nil {
		c.JSON(http.StatusUnauthorized, gin.H{
			"success": false,
			"message": "Email tidak ditemukan",
		})
		return
	}

	// Cek password bcrypt
	err = bcrypt.CompareHashAndPassword(
		[]byte(user.Password),
		[]byte(req.Password),
	)

	if err != nil {
		c.JSON(http.StatusUnauthorized, gin.H{
			"success": false,
			"message": "Password salah",
		})
		return
	}

	// Generate JWT
	token, err := utils.GenerateToken(user.ID, user.Email)

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"success": false,
			"message": "Gagal generate token",
		})
		return
	}

	// Simpan JWT ke Cookie
	c.SetSameSite(http.SameSiteLaxMode)

	c.SetCookie(
		"access_token",
		token,
		60*60*24,
		"/",
		"",
		false, // true kalau sudah HTTPS
		true,  // HttpOnly
	)

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"message": "Login berhasil",
	})
}

func Me(c *gin.Context) {

	// Ambil email dari middleware
	email := c.GetString("email")

	var user models.User

	err := config.DB.
		Where("email = ?", email).
		First(&user).Error

	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"success": false,
			"message": "User tidak ditemukan",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data": user,
	})
}

func Logout(c *gin.Context) {

	c.SetSameSite(http.SameSiteLaxMode)

	c.SetCookie(
		"access_token",
		"",
		-1,
		"/",
		"",
		false, // true kalau HTTPS
		true,
	)

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"message": "Logout berhasil",
	})
}