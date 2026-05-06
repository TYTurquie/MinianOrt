@echo off
cd c:\MinianOrt

where node >nul 2>&1
if %errorlevel% neq 0 (
  echo Node.js no esta instalado o no esta en el PATH.
  echo Descargue e instale Node.js desde https://nodejs.org/
  pause
  exit /b 1
)

echo Installing backend dependencies...
cd backend
npm install
if %errorlevel% neq 0 (
  echo Error instalando dependencias del backend.
  echo Verifique que npm este instalado y pruebe de nuevo.
  pause
  exit /b 1
)

echo.
echo Installing frontend dependencies...
cd ..\frontend
npm install
if %errorlevel% neq 0 (
  echo Error instalando dependencias del frontend.
  pause
  exit /b 1
)

echo.
echo All dependencies installed successfully!
