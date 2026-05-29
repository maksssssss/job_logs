#!/usr/bin/env pwsh
$ErrorActionPreference = 'Stop'

Set-Location -Path $PSScriptRoot

if (-not (Test-Path .env)) {
    Copy-Item .env.example .env
    Write-Host "Created .env from .env.example" -ForegroundColor Yellow
}

Write-Host "Building and starting containers..." -ForegroundColor Cyan
docker compose up --build -d

Write-Host "Waiting for server to become healthy..." -ForegroundColor Cyan
$maxAttempts = 60
$attempt = 0
while ($attempt -lt $maxAttempts) {
    try {
        $response = Invoke-WebRequest -Uri 'http://localhost:3000/api/work-types' `
            -UseBasicParsing -TimeoutSec 2 -ErrorAction Stop
        if ($response.StatusCode -eq 200) { break }
    } catch {
        Start-Sleep -Seconds 2
        $attempt++
    }
}

if ($attempt -ge $maxAttempts) {
    Write-Host "Server did not become healthy in time. Check logs:" -ForegroundColor Red
    Write-Host "  docker compose logs server" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "=========================================" -ForegroundColor Green
Write-Host "  Stack is up and running"               -ForegroundColor Green
Write-Host "=========================================" -ForegroundColor Green
Write-Host ""
Write-Host "  Frontend (UI):  " -NoNewline; Write-Host "http://localhost:5173"           -ForegroundColor Cyan
Write-Host "  Backend  (API): " -NoNewline; Write-Host "http://localhost:3000/api"       -ForegroundColor Cyan
Write-Host "  Database:       " -NoNewline; Write-Host "postgres://postgres:postgres@localhost:5432/journal" -ForegroundColor Cyan
Write-Host ""
Write-Host "  Logs:    docker compose logs -f"      -ForegroundColor DarkGray
Write-Host "  Stop:    docker compose down"         -ForegroundColor DarkGray
Write-Host "  Reset:   docker compose down -v"      -ForegroundColor DarkGray
Write-Host ""
