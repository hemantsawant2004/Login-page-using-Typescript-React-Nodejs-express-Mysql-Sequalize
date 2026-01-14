import app from "./app";
import { sequelize } from "./config/database";
import "./models/User";

const PORT = 5000;

sequelize.sync({ alter: true }).then(() => {
  console.log("DB synced");
  app.listen(PORT, () =>
    console.log(`Server running on http://localhost:${PORT}`)
  );
});
