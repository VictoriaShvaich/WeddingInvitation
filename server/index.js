const dns = require("node:dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);


const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB
const MONGO_URI =
  process.env.MONGO_URI ||
  "mongodb://127.0.0.1:27017/weddingDB";

console.log("🔗 Подключаемся к MongoDB");

// Обязательные поля
const REQUIRED_FIELDS = [
  "name",
  "attendance",
  "mus1",
  "mus2",
];

// Схема анкеты
const rsvpSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },

  attendance: {
    type: String,
    required: true,
    enum: ["Буду", "Не смогу"],
  },

  // Поле необязательное
  foodPref: {
    type: String,
    required: false,
    trim: true,
    default: "",
  },

  mus1: {
    type: String,
    required: true,
    trim: true,
  },

  mus2: {
    type: String,
    required: true,
    trim: true,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Модель
const Rsvp = mongoose.model("Rsvp", rsvpSchema);

// Подключение к MongoDB
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected");
    console.log("📂 База:", mongoose.connection.name);
    console.log("📁 Коллекция:", Rsvp.collection.name);
  })
  .catch((err) => {
    console.error("❌ MongoDB Connection Error:", err);
  });

// POST — сохранение анкеты
app.post("/api/rsvp", async (req, res) => {
  console.log("📥 Получены данные:", req.body);

  try {
    const data = req.body;

    // Проверяем обязательные поля
    const missingFields = REQUIRED_FIELDS.filter((field) => {
      return (
        typeof data[field] !== "string" ||
        data[field].trim() === ""
      );
    });

    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Не все обязательные поля заполнены",
        missingFields,
      });
    }

    // Проверяем допустимое значение присутствия
    if (!["Буду", "Не смогу"].includes(data.attendance)) {
      return res.status(400).json({
        success: false,
        message: "Некорректное значение поля attendance",
      });
    }

    // Создаём анкету
    const newRsvp = new Rsvp({
      name: data.name.trim(),
      attendance: data.attendance,

      // Предпочтения по еде необязательны
      foodPref:
        typeof data.foodPref === "string"
          ? data.foodPref.trim()
          : "",

      mus1: data.mus1.trim(),
      mus2: data.mus2.trim(),
    });

    const saved = await newRsvp.save();

    console.log("💾 Анкета сохранена:", saved._id);

    return res.status(201).json({
      success: true,
      message: "Данные успешно сохранены!",
      id: saved._id,
    });

  } catch (error) {
    console.error("❌ Ошибка сохранения:", error);

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Ошибка валидации данных",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Ошибка сервера при сохранении анкеты",
    });
  }
});

// GET — просмотр всех анкет
app.get("/api/rsvp", async (req, res) => {
  try {
    const all = await Rsvp.find().sort({
      createdAt: -1,
    });

    return res.json({
      count: all.length,
      data: all,
    });

  } catch (error) {
    console.error("❌ Ошибка чтения:", error);

    return res.status(500).json({
      success: false,
      message: "Ошибка чтения данных",
    });
  }
});

// Запуск сервера
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
