const app = require("./app");

const PORT = Number(process.env.PORT) || 3001;

app.listen(PORT, () => {
  console.log(`clwy-app-server 已启动：http://localhost:${PORT}`);
});
