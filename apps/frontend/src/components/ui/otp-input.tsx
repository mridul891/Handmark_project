"use client";

import { useRef, useState } from "react";

type OtpInputProps = {
  length?: number;
  onComplete: (otp: string) => void;
};

export default function OtpInput({ length = 6, onComplete }: OtpInputProps) {
  const [otp, setOtp] = useState<string[]>(new Array(length).fill(""));
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Handle input changes
  const handleChange = (
    index: number,
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const value = e.target.value;

    // Allow only numbers
    if (Number.isNaN(Number(value))) return;

    const newOtp = [...otp];
    // Take only the last character to handle fast typing
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);

    // Check if OTP is complete
    const combinedOtp = newOtp.join("");
    if (combinedOtp.length === length) {
      onComplete(combinedOtp);
    }

    // Move to next input if current field is filled
    if (value && index < length - 1 && inputRefs.current[index + 1]) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Handle backspace navigation
  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (
      e.key === "Backspace" &&
      !otp[index] &&
      index > 0 &&
      inputRefs.current[index - 1]
    ) {
      // Move focus to the previous input on backspace if current is empty
      inputRefs.current[index - 1]?.focus();
    }
  };

  // Handle pasting a full code
  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData
      .getData("text")
      .slice(0, length)
      .split("");

    // Stop if pasted data contains non-numbers
    if (pastedData.some((char) => Number.isNaN(Number(char)))) return;

    const newOtp = [...otp];
    pastedData.forEach((char, index) => {
      if (index < length) newOtp[index] = char;
    });
    setOtp(newOtp);

    // Trigger complete if full code was pasted
    if (pastedData.length === length) {
      onComplete(newOtp.join(""));
    }

    // Focus the next empty input, or the last one if full
    const focusIndex = Math.min(pastedData.length, length - 1);
    inputRefs.current[focusIndex]?.focus();
  };

  return (
    <div className="flex gap-2 sm:gap-3 justify-center items-center">
      {otp.map((digit, index) => (
        <input
          key={Number(index)}
          type="text"
          inputMode="numeric"
          maxLength={1}
          ref={(el) => {
            inputRefs.current[index] = el;
          }}
          value={digit}
          onChange={(e) => handleChange(index, e)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          onPaste={handlePaste}
          className="w-10 h-12 sm:w-12 sm:h-14 text-center text-xl font-semibold text-gray-900 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all shadow-sm"
        />
      ))}
    </div>
  );
}
