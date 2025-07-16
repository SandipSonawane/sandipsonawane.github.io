#!/bin/bash

# Check if a commit message was provided as a parameter
if [ -z "$1" ]; then
    read -p "Enter commit message: " msg
else
    msg="$*"
fi

echo "Committing changes with message: $msg"
git add .
git commit -m "$msg"
git push

# Build and deploy the website
npm run predeploy && npm run deploy

echo "Deployment complete!"