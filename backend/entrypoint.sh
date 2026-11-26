

#!/bin/sh

set -e

echo "Aguardando o banco de dados em db:5432"

while ! nc -z db 5432; do 
sleep 1 
done

echo "Depois que o banco ficou online"

npx prisma migrate dev 

echo "==> Iniciando a aplicação em modo dev (Nodemon)..."

npm run dev


