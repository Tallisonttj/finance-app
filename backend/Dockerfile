FROM node:26

WORKDIR /app


COPY .  .

RUN  npm install

ENV DATABASE_URL="postgresql://dummy:dummy@localhost:5432/dummy"

RUN  npx prisma generate

RUN apt-get update && apt-get install -y netcat-openbsd

RUN chmod +x entrypoint.sh

ENTRYPOINT [ "sh", "./entrypoint.sh" ]
