package middlewares

import (
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
)

func CorsMiddleware() gin.HandlerFunc {
	return func(ctx *gin.Context) {

		var (
			isOriginAllowed        bool     = false
			origin                 string   = ctx.GetHeader("Origin")
			frontend_allowed_hosts []string = strings.Split(os.Getenv("GO_BACKEND_ALLOWED_HOSTS"), ",")
			backend_allowed_hosts  []string = strings.Split(os.Getenv("GO_FRONTEND_ALLOWED_HOSTS"), ",")
			allowed_hosts          []string
		)

		allowed_hosts = append(allowed_hosts, frontend_allowed_hosts...)
		allowed_hosts = append(allowed_hosts, backend_allowed_hosts...)

		for _, allowed_host := range allowed_hosts {
			if origin == allowed_host {
				isOriginAllowed = true
				break
			}
		}

		if isOriginAllowed {
			ctx.Writer.Header().Set("Access-Control-Allow-Origin", origin)
			ctx.Writer.Header().Set("Access-Control-Allow-Credentials", "true")
			ctx.Writer.Header().Set("Access-Control-Allow-Headers", "Content-Type, origin, X-Requested-With, User-Computer-Number")
			ctx.Writer.Header().Set("Access-Control-Allow-Methods", "POST, GET, OPTIONS")
		}

		if ctx.Request.Method == "OPTIONS" {
			ctx.AbortWithStatus(http.StatusNoContent)
			return
		}

		ctx.Next()

	}
}
