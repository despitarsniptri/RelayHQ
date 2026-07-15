package services

import (
	"bytes"
	"io"
	"fmt"
	"mime"
	"net/http"
	"os"
	"path/filepath"

	"github.com/google/uuid"
)

func UploadFile(localPath string, objectPath string) (string, error) {

	fileBytes, err := os.ReadFile(localPath)
	if err != nil {
		return "", err
	}

	ext := filepath.Ext(localPath)

	fileName := uuid.New().String() + ext

	contentType := mime.TypeByExtension(ext)

	if contentType == "" {
		contentType = "application/octet-stream"
	}

	newObjectPath := objectPath+fileName;

	url := fmt.Sprintf(
		"%s/storage/v1/object/%s/%s",
		os.Getenv("SUPABASE_URL"),
		os.Getenv("SUPABASE_BUCKET"),
		newObjectPath,
	)

	req, err := http.NewRequest(
		http.MethodPost,
		url,
		bytes.NewReader(fileBytes),
	)

	if err != nil {
		return "", err
	}

	req.Header.Set(
		"Authorization",
		"Bearer "+os.Getenv("SUPABASE_SERVICE_KEY"),
	)

	req.Header.Set(
		"apikey",
		os.Getenv("SUPABASE_SERVICE_KEY"),
	)

	req.Header.Set(
		"Content-Type",
		contentType,
	)

	req.Header.Set(
		"x-upsert",
		"true",
	)

	client := &http.Client{}

	resp, err := client.Do(req)

	if err != nil {
		return "", err
	}

	defer resp.Body.Close()

	if resp.StatusCode >= 300 {
		body, _ := io.ReadAll(resp.Body)

		fmt.Println("SUPABASE:", string(body))

		return "", fmt.Errorf(
			"status %d : %s",
			resp.StatusCode,
			string(body),
		)
	}

	publicURL := fmt.Sprintf(
		"%s/storage/v1/object/public/%s/%s",
		os.Getenv("SUPABASE_URL"),
		os.Getenv("SUPABASE_BUCKET"),
		newObjectPath,
	)

	return publicURL, nil
}