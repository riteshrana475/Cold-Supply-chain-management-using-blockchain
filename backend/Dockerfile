FROM node:18-alpine

WORKDIR /usr/src/app

COPY backend/package*.json ./
RUN npm install

COPY backend/ .
COPY contracts/ /usr/src/contracts/

# Add a startup script to optionally run deploy.js and then start index.js
RUN chmod +x start.sh

EXPOSE 3000

CMD ["./start.sh"]
