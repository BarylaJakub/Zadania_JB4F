const http = require("http");

const server = http.createServer((req, res) => {
  const a = Math.random() * 100;
  const b = Math.random() * 100;
  const result = a / b;

  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  res.end(`Działanie oraz wynik: ${a.toFixed(2)} / ${b.toFixed(2)} = ${result.toFixed(4)}`);
});

server.listen(8000, () => {
  console.log("Serwer działa na porcie 8000");
});
