const express = require("express");
const app = express();

app.use(express.json());

const users = [
  {
    userId: "Kai",
    firstName: "Kaiguy",
    lastName: "Coolness",
  },
  {
    userId: "Curt",
    firstName: "Curtis",
    lastName: "Dalton",
  },
];

app.get("/users/:userId", (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({ error: "User ID is required" });
    }

    const user = users.find(
      (u) => u.userId.toLowerCase() === userId.toLowerCase()
    );

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Listening on port ${PORT}`);
});
