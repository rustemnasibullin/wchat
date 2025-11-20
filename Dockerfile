FROM	node
RUN	mkdir /app/public
WORKDIR /app
COPY public/ /app/public/
COPY *.js /app
COPY *.json /app
RUN	npm install
EXPOSE	8082
EXPOSE	443
ENTRYPOINT ["node", "main.js"]
