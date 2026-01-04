import * as React from "react";
import { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { AnimatePresence, motion } from "motion/react";
import { Send } from "lucide-react";
import { toast } from "sonner";
import { chatService } from "@/Services";
import { useNavigate } from "react-router-dom";

const PLACEHOLDERS = [
  "What career paths fit my interests?",
  "Suggest top jobs for my skills.",
  "How do I choose the right college?",
  "What are the best careers for introverts?",
  "How can I improve my resume?",
  "Show me trending careers in technology.",
];

const AIChatInput = () => {
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [showPlaceholder, setShowPlaceholder] = useState(true);
  const [isActive, setIsActive] = useState(false);
  const wrapperRef = useRef(null);
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    watch,
    formState: { isSubmitting },
    setValue,
  } = useForm({
    mode: "onChange",
    defaultValues: { query: "" },
  });

  const inputValue = watch("query");

  useEffect(() => {
    if (isActive || inputValue) return;
    const interval = setInterval(() => {
      setShowPlaceholder(false);
      setTimeout(() => {
        setPlaceholderIndex((prev) => (prev + 1) % PLACEHOLDERS.length);
        setShowPlaceholder(true);
      }, 400);
    }, 3000);
    return () => clearInterval(interval);
  }, [isActive, inputValue]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        if (!inputValue) setIsActive(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [inputValue]);

  const handleActivate = () => setIsActive(true);

  const containerVariants = {
    collapsed: {
      height: 58,
      boxShadow: "0 2px 8px 0 rgba(0,0,0,0.08)",
      transition: { type: "spring", stiffness: 120, damping: 18 },
    },
  };

  const placeholderContainerVariants = {
    initial: {},
    animate: { transition: { staggerChildren: 0.025 } },
    exit: { transition: { staggerChildren: 0.015, staggerDirection: -1 } },
  };

  const letterVariants = {
    initial: {
      opacity: 0,
      filter: "blur(12px)",
      y: 10,
    },
    animate: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: {
        opacity: { duration: 0.25 },
        filter: { duration: 0.4 },
        y: { type: "spring", stiffness: 80, damping: 20 },
      },
    },
    exit: {
      opacity: 0,
      filter: "blur(12px)",
      y: -10,
      transition: {
        opacity: { duration: 0.2 },
        filter: { duration: 0.3 },
        y: { type: "spring", stiffness: 80, damping: 20 },
      },
    },
  };

  const onSubmit = async (data) => {
    try {
      if (!data.query.trim()) {
        throw new Error("Query cannot be empty.");
      }
      const result = await chatService.sendChatQuery(data.query)
      if(!result.message) {
        throw new Error(result.message)
      }
      navigate('/user/road-map', { state: result.data.answer })
      toast.success(result.message)
    } catch (error) {
      toast.error(error.message)
    }
  };

  return (
    <div className="w-full flex justify-center items-center text-black">
      <motion.div
        ref={wrapperRef}
        className="w-full max-w-3xl"
        variants={containerVariants}
        animate="collapsed"
        initial="collapsed"
        style={{ overflow: "hidden", borderRadius: 32, background: "#fff" }}
      >
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col items-stretch w-full h-full">
          <div className="flex items-center gap-2 p-2 rounded-full bg-white max-w-3xl w-full">
            <div className="relative flex-1">
              <input
                type="text"
                {...register("query")}
                value={inputValue}
                onChange={(e) => setValue("query", e.target.value)}
                className="flex-1 border-0 outline-0 rounded-md py-0 text-base bg-transparent w-full font-normal text-center
    disabled:bg-gray-200 disabled:text-gray-400"
                style={{ position: "relative", zIndex: 1 }}
                onFocus={handleActivate}
                disabled={isSubmitting}
              />
              <div className="absolute left-0 top-0 w-full h-full pointer-events-none flex items-center justify-center px-3 py-2">
                <AnimatePresence mode="wait">
                  {showPlaceholder && !isActive && !inputValue && (
                    <motion.span
                      key={placeholderIndex}
                      className="text-black select-none pointer-events-none"
                      style={{
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        zIndex: 0,
                      }}
                      variants={placeholderContainerVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                    >
                      {PLACEHOLDERS[placeholderIndex]
                        .split("")
                        .map((char, i) => (
                          <motion.span key={i} variants={letterVariants} style={{ display: "inline-block" }}>
                            {char === " " ? "\u00A0" : char}
                          </motion.span>
                        ))}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </div>
            <button
              className="flex items-center gap-1 bg-black hover:bg-blue-500 text-white p-3 rounded-full font-medium justify-center
    disabled:bg-gray-400 disabled:text-gray-200"
              title="Send"
              type="submit"
              tabIndex={-1}
              disabled={isSubmitting}
            >
              <Send size={18} />
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export { AIChatInput };