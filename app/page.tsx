"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type Mood = "normal" | "sad";

const positiveMessages = [
  "Чи бодож байгаагаасаа илүү хүчтэй охин шүү 💛",
  "Би чамаар бахархаж байна 🌟",
  "Хөөрхөн охин чинь байнга инээмсэглэж явах хэрэгтэй шүү дээ💕",
  "Хэцүү зүйлс үргэлж ард хоцордог🌈",
  "Чи ганцаараа биш шүү. I'm here for you🤍",
  "Better days will come💕"
];

const cheerMessages = [
  "Энэ project минь чиний сэтгэлийг дээрдүүлнэ гэж найдаж байна😊",
  "Өнөөдөр хэцүү байлаа ч үргэлж маргааш ирдэг гэдгийг санааарай✨",
  "You deserve happiness 🌸",
  "Чи хангалттай хичээж байгаа🔥"
];

const motivationMessages = [
  "Сэтгэл санаа нь дээрдэх юм бол үнээтэй чихэр авж өгнө шүү😆",
  "Keep going. You're doing great 🔥",
  "Small steps still move you forward 🚶",
  "Don't give up now 💪"
];

export default function Home() {
  const [message, setMessage] = useState("");
  const [mood, setMood] = useState<Mood>("normal");

  useEffect(() => {
    generateMessage();
  }, []);

  const randomMsg = (arr: string[]) => {
    return arr[Math.floor(Math.random() * arr.length)];
  };

  const generateMessage = () => {
    setMessage(randomMsg(positiveMessages));
  };

  const sadMode = () => {
    setMood("sad");
    setMessage("It's okay to feel sad sometimes. I'm here with you 💙");
  };

  const cheerUp = () => {
    setMood("normal");
    setMessage(randomMsg(cheerMessages));
  };

  const motivate = () => {
    setMood("normal");
    setMessage(randomMsg(motivationMessages));
  };

  const mascotTalk = () => {
    setMessage("I'm your support cat 🐱 You're doing great!");
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          mood === "normal"
            ? "linear-gradient(135deg,#fbc2eb,#a6c1ee)"
            : "linear-gradient(135deg,#667eea,#764ba2)"
      }}
    >
      <div
        style={{
          background: "rgba(255,255,255,0.15)",
          padding: "40px",
          borderRadius: "25px",
          textAlign: "center",
          color: "white",
          width: "340px"
        }}
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          style={{ fontSize: "50px" }}
        >
          🐱
        </motion.div>

        <h1>Daily Support</h1>

        <motion.h2
          key={message}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{ marginTop: "20px" }}
        >
          {message}
        </motion.h2>

        <div style={{ marginTop: "30px" }}>
          <button onClick={generateMessage} style={btn}>✨ New Message</button>
          <button onClick={sadMode} style={btn}>💙 I'm sad</button>
          <button onClick={cheerUp} style={btn}>🌈 Cheer me up</button>
          <button onClick={motivate} style={btn}>🔥 Motivate me</button>
          <button onClick={mascotTalk} style={btn}>🐱 Talk to mascot</button>
        </div>
      </div>
    </div>
  );
}

const btn: React.CSSProperties = {
  display: "block",
  width: "100%",
  padding: "10px",
  marginTop: "10px",
  borderRadius: "20px",
  border: "none",
  cursor: "pointer",
  fontWeight: "bold"
};