START_DIR=$PWD
cd ~/code/PixelStreamingInfrastructure/SignallingWebServer/platform_scripts/bash
docker run -e AWS_REGION=us-east-1 -e AWS_LOGIN_CACHE_DIRECTORY=/home/node/.aws/login/cache -e AWS_SDK_LOAD_CONFIG=1 -e AWS_PAGER="" --name wilbur_latest --network host --rm wilbur --rest_api true
./docker-stop-wilbur.sh
cd $START_DIR