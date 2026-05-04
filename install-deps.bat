@echo off
echo Installing backend dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
  echo Error installing backend dependencies
  exit /b 1
)

echo.
echo Installing frontend dependencies...
cd ../frontend
call npm install
if %errorlevel% neq 0 (
  echo Error installing frontend dependencies
  exit /b 1
)

echo.
echo All dependencies installed successfully!
cd ..
