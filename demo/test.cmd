curl -i -X POST http://127.0.0.1:8081/m2m  --data-ascii @vec1.json 
curl -i -X POST http://127.0.0.1:8081/m2m  --data-ascii @vec2.json 
curl -i -X POST http://127.0.0.1:8081/m2m  --data-ascii @cmd1.json 
curl -i -X POST http://127.0.0.1:8081/m2m  --data-ascii @cmd2.json 
curl -i -X POST http://127.0.0.1:8081/m2m  --data-ascii @cmd3.json 

curl -i -X GET http://127.0.0.1:8081/VECTOR?gpsid=x1307 
curl -i -X GET http://127.0.0.1:8081/VECTOR?gpsid=x2307 
curl -i -X GET http://127.0.0.1:8081/COMMAND?gpsid=x2307 
curl -i -X GET http://127.0.0.1:8081/COMMAND?gpsid=x2307 
