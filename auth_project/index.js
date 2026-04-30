const express = require("express");
const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const morgan = require("morgan");

const app = express();
const prisma = new PrismaClient();

app.use(express.json());
app.use(morgan("dev"));


const TEMP_SECRET = "ar_rooms";
const MAIN_SECRET = "ar_main_rooms";

const middleware1 = (req, res, next) => {
  console.log("middleware1");
  next();
};

const middleware2 = (req, res, next) => {
  console.log("middleware2");
  next();
};

app.use(middleware1);
app.use(middleware2);


const authMiddleware = (req, res, next) => {
  try {
    if (!req.headers.authorization) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = req.headers.authorization.split(" ")[1];

    const decoded = jwt.verify(token, TEMP_SECRET);

    req.user = {
      user_id: decoded.user_id,
      role: decoded.role,
    };

    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid Token" });
  }
};
const RBAC = (USERS) => {
  return (req, res, next) => {
    const { role } = req.user;

    if (role === USERS) {
      next();
    } else {
      res.status(403).send("no access for this role");
    }

    console.log(role);
  };
};

app.get("/", (req, res) => {
  res.send("Server running ");
});

app.post("/register", async (req, res) => {
  try {
    const data = req.body;

    const isUserExists = await prisma.users.findUnique({
      where: { email_id: data.email_id },
    });

    if (isUserExists) {
      return res.status(409).json({
        message: "User email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const newUser = await prisma.users.create({
      data: {
        email_id: data.email_id,
        password: hashedPassword,
        phone_number: data.phone_number,
      },
    });

    const { password, ...userData } = newUser;

    res.status(201).json({
      message: "User registered successfully",
      data: userData,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

app.post("/login", async (req, res) => {
  try {
    const data = req.body;

    if (!data.email_id || !data.password) {
      return res.status(400).json({
        message: "Email and password required",
      });
    }

    const user = await prisma.users.findUnique({
      where: { email_id: data.email_id },
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const isPasswordValid = await bcrypt.compare(
      data.password,
      user.password
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }


    const tempToken = jwt.sign(
      {
        user_id: user.user_id,
        role: user.role,
      },
      TEMP_SECRET,
      { expiresIn: "5m" }
    );

    const mainToken = jwt.sign(
      {
        user_id: user.user_id,
        role: user.role,
      },
      MAIN_SECRET,
      { expiresIn: "1h" }
    );

    const { password, ...userData } = user;

    res.status(200).json({
      message: "Login successful",
      data: {
        user: userData,
        token: { tempToken, mainToken },
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

app.post("/refresh", (req, res) => {
  const { mainToken } = req.body;

  jwt.verify(mainToken, MAIN_SECRET, (err, decoded) => {
    if (err) {
      return res.status(401).json({
        message: "Invalid token",
      });
    }

    const tempToken = jwt.sign(
      {
        user_id: decoded.user_id,
        role: decoded.role,
      },
      TEMP_SECRET,
      { expiresIn: "5m" }
    );

    res.status(200).json({
      message: "New token generated",
      data: tempToken,
    });
  });
});

app.get("/users", authMiddleware, async (req, res) => {
  const users = await prisma.users.findMany();
  res.json(users);
});

app.get(
  "/user/:user_id",
  authMiddleware,
  RBAC("USERS"),
  async (req, res) => {
    const { user_id } = req.params;

    const user = await prisma.users.findUnique({
      where: { user_id: Number(user_id) },
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.json(user);
  }
);

const PORT =  3000;

app.listen(PORT, () => {
  console.log("server in running ",PORT);
});