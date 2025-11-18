import React, { useState, useEffect, useCallback, useRef } from 'react';
import { generateWords } from '../utils/words';
import { type State } from '../types';

const INITIAL_WORDS_COUNT = 150;

export const useEngine = () => {
  const [state, setState] = useState<State>('start');
  const [words, setWords] = useState<string>('');
  const [userInput, setUserInput] = useState('');
  const [duration, setDuration] = useState(30);
  const [timeLeft, setTimeLeft] = useState(duration);
  const [errors, setErrors] = useState(0);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(0);
  const [wpmHistory, setWpmHistory] = useState<{ time: number, wpm: number }[]>([]);

  const inputRef = useRef<HTMLInputElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const isStarting = state === 'start' && userInput.length > 0;
  
  const focusInput = useCallback(() => {
    inputRef.current?.focus();
  }, []);

  const restartTest = useCallback(() => {
    if (timer.current !== undefined) {
      clearInterval(timer.current);
      timer.current = undefined;
    }
    setState('start');
    setTimeLeft(duration);
    setWords(generateWords(INITIAL_WORDS_COUNT));
    setUserInput('');
    setErrors(0);
    setWpm(0);
    setAccuracy(0);
    setWpmHistory([]);
    focusInput();
  }, [duration, focusInput]);

  useEffect(() => {
    restartTest();
  }, [duration, restartTest]);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (state === 'finish') return;

    const { value } = e.target;
    
    // Prevent leading space
    if (userInput.length === 0 && value.trim() === '') {
      return;
    }

    setUserInput(value);
  }, [state, userInput]);

  // Calculate errors whenever input changes
  useEffect(() => {
    const errorCount = userInput.split('').reduce((acc, char, index) => {
      if (char !== words[index]) {
        return acc + 1;
      }
      return acc;
    }, 0);
    setErrors(errorCount);
  }, [userInput, words]);

  // Timer and Stats Logic
  useEffect(() => {
    if (isStarting) {
      setState('run');
      timer.current = window.setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setState('finish');
            if (timer.current !== undefined) clearInterval(timer.current);
            return 0;
          }

          const elapsedTime = duration - prev + 1;
          const totalTyped = userInput.length;
          const correctChars = totalTyped - errors;
          const currentWpm = correctChars > 0 ? (correctChars / 5) / (elapsedTime / 60) : 0;
          
          setWpm(Math.round(currentWpm));
          setWpmHistory((prevHistory) => [...prevHistory, { time: elapsedTime, wpm: Math.round(currentWpm) }]);

          return prev - 1;
        });
      }, 1000);
    }
  }, [isStarting, duration, errors, userInput.length]);

  useEffect(() => {
    if (state === 'finish') {
      if (timer.current !== undefined) {
        clearInterval(timer.current);
        timer.current = undefined;
      }
      const totalTyped = userInput.length;
      const correctChars = totalTyped - errors;
      const finalWpm = (correctChars / 5) / (duration / 60);
      setWpm(Math.round(finalWpm > 0 ? finalWpm : 0));
      const finalAccuracy = totalTyped > 0 ? ((totalTyped - errors) / totalTyped) * 100 : 0;
      setAccuracy(Math.round(finalAccuracy));
    }
  }, [state, userInput.length, errors, duration]);

  return {
    state,
    words,
    userInput,
    wpm,
    accuracy: state === 'finish' ? accuracy : (userInput.length > 0 ? Math.round(((userInput.length - errors) / userInput.length) * 100) : 100),
    timeLeft,
    errors,
    totalTyped: userInput.length,
    restartTest,
    duration,
    setDuration,
    wpmHistory,
    inputRef,
    handleInputChange,
    focusInput
  };
};