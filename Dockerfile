FROM node:24.13.1

WORKDIR /usr/src/app

COPY ./package*.json ./
RUN npm install

COPY ./src/ ./src
COPY ./jest.config.js ./
COPY ./tests/ ./tests

EXPOSE 8080 9229
ENV EXPRESS_PARSER_LIMIT=2.66mb

CMD ["npm", "start"]