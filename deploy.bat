:: filepath: deploy.bat
@echo off
REM Check if a commit message was provided as a parameter
if "%~1"=="" (
  set /p msg="Enter commit message: "
) else (
  set "msg=%*"
)

echo Committing changes with message: %msg%
git add .
git commit -m "%msg%"
git push

REM Build and deploy the website
npm run predeploy && npm run deploy

pause