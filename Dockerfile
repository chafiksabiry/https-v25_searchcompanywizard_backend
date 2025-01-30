FROM node:20

WORKDIR /app

COPY package*.json ./

ENV PORT=3000
ENV MONGODB_URI=mongodb+srv://elhoucineqara114:1jgjM5HlRifgbIn5@gigdb.zbcmc.mongodb.net/
RUN npm install

COPY . .

RUN npm run build

RUN npm install -g serve

EXPOSE 5173

CMD ["serve", "-s", "dist", "-l", "5173"]