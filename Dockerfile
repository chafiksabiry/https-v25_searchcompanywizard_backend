FROM node:20

WORKDIR /app

COPY package*.json ./

ENV PORT=5001
ENV MONGODB_URI=mongodb://harx:gcZ62rl8hoME@38.242.208.242:27018/V25_CompanySearchWizard
ENV OPENAI_API_KEY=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
RUN npm install

COPY . .

RUN npm run build

EXPOSE 5001

CMD ["npm", "start"]