package utils

import (
	"os"
	"time"

	"github.com/golang-jwt/jwt/v5"
)

// Secret key diambil dari .env
var SecretKey = []byte(os.Getenv("JWT_SECRET"))

// Custom JWT Claims
type JWTClaims struct {
	UserID uint   `json:"user_id"`
	Email  string `json:"email"`
	jwt.RegisteredClaims
}

// Generate JWT
func GenerateToken(userID uint, email string) (string, error) {

	claims := JWTClaims{
		UserID: userID,
		Email:  email,
		RegisteredClaims: jwt.RegisteredClaims{
			IssuedAt:  jwt.NewNumericDate(time.Now()),
			ExpiresAt: jwt.NewNumericDate(time.Now().Add(24 * time.Hour)),
		},
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)

	return token.SignedString(SecretKey)
}