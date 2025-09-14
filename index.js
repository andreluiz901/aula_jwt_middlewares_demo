import express from 'express';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());

const SECRET = process.env.JWT_SECRET;

const database = {
  users: [
    { id: 1, username: 'andre', password: 'password1', role: 'admin' },
    { id: 2, username: 'user2', password: 'password2', role: 'user' }
  ]
};

// Rota de login
app.post('/login', (req, res) => {
  const { username } = req.body;
  const { password } = req.body;

  if (!username) {
    return res.status(400).json({ error: 'username é obrigatório' });
  }

  if (!password) {
    return res.status(400).json({ error: 'password é obrigatório' });
  }

  const user = database.users.find(u => u.username === username && u.password === password);
  
  if (!user) {
    return res.status(401).json({ error: 'Credenciais inválidas' });
  }

  // Gera um token JWT
  const token = jwt.sign({ username }, SECRET, { expiresIn: '1h' });

  return res.json({ token });
});


// Middleware que valida JWT
export function autenticarToken(req, res, next) {
  const authHeader = req.headers.authorization
  const token = authHeader.split(' ')[1];

  if (!token) {
    return res.sendStatus(401); // Unauthorized
  }

  jwt.verify(token, SECRET, (err, user) => {

    if (err) {
      return res.sendStatus(403); // Forbidden
    }
    
    req.user = user;
  
    next();
  });
}

// Rota protegida
app.get('/profile', autenticarToken, (req, res) => {
  res.json({ mensagem: `Bem-vindo, ${req.user.username}!` });
});


const port = process.env.PORT || 3000;

app.listen(port, () => console.log(`Servidor rodando na porta ${port}`));