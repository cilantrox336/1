# Simple HTTP Server in PowerShell
# Usage: .\server.ps1 -Port 8000

param(
    [int]$Port = 8000,
    [string]$Directory = "."
)

# Import required assemblies
Add-Type -AssemblyName System.Web
Add-Type -AssemblyName System.Net

# Create HTTP listener
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()

Write-Host "Server started at http://localhost:$Port"
Write-Host "Press Ctrl+C to stop the server"

try {
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response
        
        # Get the requested file path
        $localPath = $request.Url.LocalPath
        if ($localPath -eq "/") {
            $localPath = "/index.html"
        }
        
        $filePath = Join-Path $Directory ($localPath -replace "/", [System.IO.Path]::DirectorySeparatorChar)
        $filePath = [System.IO.Path]::GetFullPath($filePath)
        
        # Security check - ensure the file is within the specified directory
        $baseDir = [System.IO.Path]::GetFullPath($Directory)
        if (-not $filePath.StartsWith($baseDir)) {
            $response.StatusCode = 403
            $response.Close()
            continue
        }
        
        # Check if file exists
        if ([System.IO.File]::Exists($filePath)) {
            try {
                # Determine content type
                $extension = [System.IO.Path]::GetExtension($filePath).ToLower()
                $contentType = "text/html"
                
                switch ($extension) {
                    ".html" { $contentType = "text/html" }
                    ".css" { $contentType = "text/css" }
                    ".js" { $contentType = "application/javascript" }
                    ".json" { $contentType = "application/json" }
                    ".jpg" { $contentType = "image/jpeg" }
                    ".jpeg" { $contentType = "image/jpeg" }
                    ".png" { $contentType = "image/png" }
                    ".gif" { $contentType = "image/gif" }
                    ".svg" { $contentType = "image/svg+xml" }
                }
                
                # Set response headers
                $response.ContentType = $contentType
                $response.Headers.Add("Access-Control-Allow-Origin", "*")
                $response.Headers.Add("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
                $response.Headers.Add("Access-Control-Allow-Headers", "Content-Type")
                
                # Write file content
                $fileBytes = [System.IO.File]::ReadAllBytes($filePath)
                $response.ContentLength64 = $fileBytes.Length
                $response.OutputStream.Write($fileBytes, 0, $fileBytes.Length)
            }
            catch {
                $response.StatusCode = 500
                $response.StatusDescription = "Internal Server Error"
            }
        }
        else {
            $response.StatusCode = 404
            $response.StatusDescription = "Not Found"
        }
        
        $response.Close()
    }
}
finally {
    $listener.Stop()
    Write-Host "Server stopped"
}