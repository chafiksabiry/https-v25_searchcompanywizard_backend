FROM node:20

WORKDIR /app

COPY package*.json ./

ENV PORT=5001
ENV OPENAI_API_KEY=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
ENV MONGODB_URI=mongodb://harx:ix5S3vU6BjKn4MHp@207.180.226.2:27017/V25_HarxPreProd

RUN npm install

COPY . .

RUN npm run build

EXPOSE 5001

CMD ["npm", "start"]