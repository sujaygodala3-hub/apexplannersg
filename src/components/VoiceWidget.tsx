import { useState, useCallback, useRef } from "react";
import { Mic, MicOff } from "lucide-react";
import OpenAI from "openai";

declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

/* ===========================
   OPENAI SETUP (DEMO MODE)
=========================== */

const openai = new OpenAI({
  dangerouslyAllowBrowser: true,
});

export default function VoiceWidget() {
  const [listening, setListening] = useState(false);
  const [status, setStatus] = useState("Not listening");
  const recognitionRef = useRef<any>(null);

  const startListening = useCallback(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setStatus("Not supported");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognitionRef.current = recognition;

    recognition.onresult = async (event: any) => {
      const result = event.results[0][0].transcript.toLowerCase();
      setStatus("Thinking...");

      try {
        const completion = await openai.chat.completions.create({
          model: "gpt-4o-mini",
          messages: [
            {
              role: "system",
              content: `
You are an elite AI academic planner for AP-level students.
Give concise, strategic study advice.
Consider burnout and workload balance.
Use planner data if available.
              `,
            },
            {
              role: "user",
              content: `
Planner Data:
${localStorage.getItem("plannerData") || "No planner data"}

Question:
${result}
              `,
            },
          ],
          temperature: 0.6,
        });

        const reply =
          completion.choices[0].message.content ||
          "I couldn't process that.";

        setStatus("Responded");

        if ("speechSynthesis" in window) {
          const utterance = new SpeechSynthesisUtterance(reply);
          utterance.rate = 1.05;
          window.speechSynthesis.speak(utterance);
        }
      } catch (err) {
        console.error(err);
        setStatus("AI unavailable");
      }

      setListening(false);
    };

    recognition.onerror = () => {
      setListening(false);
      setStatus("Error");
    };

    recognition.onend = () => {
      setListening(false);
      setStatus("Not listening");
    };

    recognition.start();
    setListening(true);
    setStatus("Listening...");
  }, []);

  const stopListening = () => {
    recognitionRef.current?.stop();
    setListening(false);
    setStatus("Not listening");
  };

  return (
    <button
      onClick={listening ? stopListening : startListening}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-full bg-primary/20 border border-primary/30 backdrop-blur-lg shadow-xl hover:scale-105 transition-all"
    >
      {listening ? (
        <MicOff className="w-5 h-5 text-primary animate-pulse" />
      ) : (
        <Mic className="w-5 h-5 text-primary" />
      )}

      <span className="text-xs font-medium text-foreground">
        {status}
      </span>
    </button>
  );
}
