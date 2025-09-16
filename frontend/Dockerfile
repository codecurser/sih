FROM node:20-alpine as deps
WORKDIR /app
COPY package.json /app/package.json
RUN npm install

FROM node:20-alpine
WORKDIR /app
COPY --from=deps /app/node_modules /app/node_modules
COPY . /app
EXPOSE 3000
CMD ["npm", "run", "dev"]
