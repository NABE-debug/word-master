"use client";

import React, { useState } from "react";
import {questions, Question } from "@/data/words";

const words = ["apple", "banana", "cherry"];

export default function Home() {
  const[currentIndex, setCurrentIndex] = useState(0);//現在の問題番号
  const[message, sentMessage] = useState("");//メッセージ
  const[score, setScore] = useState(0);//スコア

  const currentQuestion: Question = questions[currentIndex];


  //回答チェック用
  const checkAnswer = (choice: string) => {
    if (choice === currentQuestion.answer) {
      sentMessage("正解！");
      setScore(score + 1);
    } else {
      sentMessage("不正解…");
    }

    setTimeout(() => {
      nextQuestion();
      sentMessage("");
    }, 1000);
  };




  //次の問題へ進む
  const nextQuestion = () =>{
    const nextIndex = (currentIndex+1)%questions.length;
    setCurrentIndex(nextIndex);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-4">英単語ゲーム</h1>
      <p className="text-x1 mb-4">スコア:{score}/{currentIndex+1}</p>
      <p className="text-x1 mb-4">{currentQuestion.word}</p>
      <div className="flex gap-2 flex-wrap mb-4">
        {currentQuestion.choices.map((choice) => (
          <button
            key={choice}
            onClick={() => {checkAnswer(choice)}}
            className="px-4 py-2 bg-blue-500 text-white rounded hover-blue-600"
          >
            {choice}
          </button>
        ))}
      </div>
      <p className="text-lg mb-4">{message}</p>
    </div>
  );
}