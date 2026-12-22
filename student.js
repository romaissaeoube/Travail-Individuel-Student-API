const http = require('http');
const students = [
    { id: 1, nom: 'Alami', prenom: 'Fatima zahrae', filiere: 'DEV' },
    { id: 2, nom: 'Loussif', prenom: 'Youssef', filiere: 'DEV' },
    { id: 3, nom: 'Dalaa', prenom: 'Salma', filiere: 'DEV' },
    { id: 4, nom: 'Nejjar', prenom: 'Adam', filiere: 'DEV' },
    { id: 5, nom: 'Fassi', prenom: 'Meryem', filiere: 'DEV' }
];
const server = http.createServer((req, res) => {
    if (req.method === 'GET' && req.url === '/') {
        res.end('Bienvenue dans Student API');
    } else if (req.method === 'GET' && req.url === '/students') {
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify(students));
    } else if (req.method === 'GET' && req.url === '/about') {
        res.end('Application de gestion des etudiants');
    } else if (req.method === 'GET' && req.url === '/health') {
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({
            status: 'OK',
            service: 'Student API'
        }));
    } else {
        res.statusCode = 404;
        res.end('Page introuvable');
    }
});
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Student API : ${PORT}`);
});