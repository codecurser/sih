FROM node:20-alpine
WORKDIR /app
COPY package.json /app/package.json
RUN npm install --production
COPY . /app
EXPOSE 4000
CMD ["node", "index.js"]
