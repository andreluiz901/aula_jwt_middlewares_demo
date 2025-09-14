# Aula Autenticação + JWT + Middlewares

## Passos para rodar

- Clone este repositório (`git clone`)

- Acesse o repositório clonado (`cd jwt-middleware-demo`)

- Instale as dependências (`npm install`)

- criar arquivo .env com as variáveis `JWT_SECRET` e `PORT`

- criar uma chave segura para o secret, usando `openssl rand -base64 64` ou `node -e "console.log(require('crypto').randomBytes(64).toString('base64'))"` e atribuir o valor na variável da env

- Inicialize o server (`npm start`)

- A API estará em http://localhost:PORT.

## Testando com curl

```shell
curl -s -X POST http://localhost:3000/login \
-H "Content-Type: application/json" \
-d '{"username":"andre"}'
```

Resposta JSON exemplo:

```
{ "token": "eyJhbGciOi..." }
```

Usar token no endpoint protegido:

```shell
curl -s -H "Authorization: Bearer <TOKEN>" http://localhost:3000/profile
```

## Testando com Postman (passo-a-passo)

1. Importar collection: (ver seção abaixo com JSON para importar) — ou crie manualmente as requisições.
2. Requisição 1 — Login:
   - Método: POST
   - URL: http://localhost:3000/login
   - Body → raw → JSON: { "username": "andre", password: "password1" }
   - Enviar → você verá a propriedade token no corpo da resposta.
3. Requisição 2 — Profile:
   - Método: GET
   - URL: http://localhost:3000/profile
   - Em Authorization escolha "Bearer Token" e no campo cole o jwt token.
   - Enviar → você verá { "mensagem": "Bem-vindo, andre!" }.

## Links

- [Slides da Aula](https://docs.google.com/presentation/d/1DSJEmw64H_DUfMYn29_X6zirxaIKGtAU-8qpv0q6I7Q/edit?usp=sharing)
- [NPM JWT](https://www.npmjs.com/package/jsonwebtoken)
- [JWT](jwt.io)
- [What is JWT?](https://www.jwt.io/introduction#what-is-json-web-token-structure)
- [RFC7519 - JWT](https://datatracker.ietf.org/doc/html/rfc7519)
