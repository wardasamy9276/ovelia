"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Send,
  Bot,
  User,
  RotateCcw,
  ShoppingBag,
  CheckCircle2,
  Wand2,
  Tag,
} from "lucide-react";
import { useLanguage } from "@/app/context/LanguageContext";

export interface ChatRecommendedProduct {
  sku: string;
  nameAr: string;
  nameEn: string;
  shadeAr: string;
  shadeEn: string;
  swatchHex: string;
  imageUrl: string;
  originalPriceEgp: number;
  discountPct: number;
}

export interface AssistantChatMessage {
  id: string;
  role: "assistant" | "user";
  textAr: string;
  textEn: string;
  timestamp: string;
  recommendedProduct?: ChatRecommendedProduct;
}

interface QuickPromptOption {
  id: string;
  labelAr: string;
  labelEn: string;
  promptAr: string;
  promptEn: string;
}

const QUICK_START_PROMPTS: QuickPromptOption[] = [
  {
    id: "qp-1",
    labelAr: "✨ رشحيلي روتين لبشرتي",
    labelEn: "✨ Recommend a skin routine",
    promptAr: "رشحيلي روتين عناية بالبشرة لزيادة النضارة والترطيب.",
    promptEn: "Recommend a skincare routine for glow and deep hydration.",
  },
  {
    id: "qp-2",
    labelAr: "💧 بشرتي مختلطة وعايزة سيروم",
    labelEn: "💧 Serum for combination skin",
    promptAr: "بشرتي مختلطة، إيه أفضل سيروم لتوازن المسام والإشراقة؟",
    promptEn: "I have combination skin, what is the best serum for pores and glow?",
  },
  {
    id: "qp-3",
    labelAr: "☀️ أفضل واقي شمس خفيف",
    labelEn: "☀️ Lightweight daily sunscreen",
    promptAr: "عايزة واقي شمس خفيف غير دهني ينفع قبل المكياج.",
    promptEn: "I need a lightweight, non-greasy sunscreen suitable under makeup.",
  },
  {
    id: "qp-4",
    labelAr: "🌙 عناية ليلية مكثفة",
    labelEn: "🌙 Overnight recovery care",
    promptAr: "إيه أفضل ماسك أو كريم ليلي لترميم البشرة أثناء النوم؟",
    promptEn: "What is the best overnight mask or cream for skin recovery?",
  },
];

function buildAssistantReply(userText: string): {
  textAr: string;
  textEn: string;
  recommendedProduct?: ChatRecommendedProduct;
} {
  const q = userText.toLowerCase();

  if (q.includes("سيروم") || q.includes("مختلط") || q.includes("serum") || q.includes("pore")) {
    return {
      textAr:
        "للبشرة المختلطة وتوحيد الإشراقة، أنصحك بسيروم فيتامين سي والنياسيناميد صباحاً قبل المرطب؛ قوامه خفيف وسريع الامتصاص بدون أي لمعان زائد.",
      textEn:
        "For combination skin and even radiance, I recommend Vitamin C & Niacinamide Serum in the morning before moisturizer—featherlight and fast-absorbing.",
      recommendedProduct: {
        sku: "ORV-SK-103",
        nameAr: "سيروم فيتامين سي والإشراقة",
        nameEn: "Vitamin C Radiance Serum",
        shadeAr: "عنبر مشرق",
        shadeEn: "Bright Amber",
        swatchHex: "#F59E0B",
        imageUrl:
          "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=900&q=80",
        originalPriceEgp: 790,
        discountPct: 25,
      },
    };
  }

  if (q.includes("شمس") || q.includes("spf") || q.includes("sun") || q.includes("واقي")) {
    return {
      textAr:
        "واقي الشمس الشفاف SPF50+ مصمم بقوام مخملي غير دهني يترك إشراقة ناعمة ويثبت المكياج فوقه بسهولة طوال اليوم.",
      textEn:
        "Invisible Glow Sun Shield SPF50+ features a velvety non-greasy texture with a soft glow base that layers effortlessly under makeup.",
      recommendedProduct: {
        sku: "ORV-SK-109",
        nameAr: "واقي شمس شفاف بإشراقة SPF50+",
        nameEn: "Invisible Glow Sun Shield SPF50+",
        shadeAr: "شفاف مضيء",
        shadeEn: "Clear Glow",
        swatchHex: "#FDE047",
        imageUrl:
          "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=900&q=80",
        originalPriceEgp: 820,
        discountPct: 20,
      },
    };
  }

  if (q.includes("ليل") || q.includes("ماسك") || q.includes("night") || q.includes("mask")) {
    return {
      textAr:
        "للعناية الليلية المكثفة، استخدمي ماسك الليل الكريستالي بالسكوالين كخطوة أخيرة قبل النوم؛ يرطب بعمق ويمنحك ملمساً ناعماً وممتلئاً صباحاً.",
      textEn:
        "For intensive overnight care, apply Squalane Crystal Night Mask as your final step before sleep for deep moisture and plush morning softness.",
      recommendedProduct: {
        sku: "ORV-SK-105",
        nameAr: "ماسك الليل الكريستالي بالسكوالين",
        nameEn: "Squalane Crystal Night Mask",
        shadeAr: "زمرد ليلي",
        shadeEn: "Night Emerald",
        swatchHex: "#10B981",
        imageUrl:
          "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=900&q=80",
        originalPriceEgp: 1050,
        discountPct: 20,
      },
    };
  }

  return {
    textAr:
      "أهلاً بكِ في مساعد ORVELIA الذكي ✨ لبشرة نضرة وممتلئة بالترطيب طوال اليوم، ابدئي بغسول لطيف ثم كريم الذهب والهيالورونيك المرطب بلمسة شامبين ناعمة.",
    textEn:
      "Welcome to ORVELIA Smart Assistant ✨ For plump, radiant skin all day, start with a gentle cleanser followed by 24K Gold & Hyaluronic Cream.",
    recommendedProduct: {
      sku: "ORV-SK-101",
      nameAr: "كريم الذهب والهيالورونيك المرطب",
      nameEn: "24K Gold & Hyaluronic Cream",
      shadeAr: "ذهبي شامبين",
      shadeEn: "Champagne Gold",
      swatchHex: "#CDA434",
      imageUrl:
        "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=80",
      originalPriceEgp: 950,
      discountPct: 20,
    },
  };
}

interface OrveliaAssistantChatProps {
  onAddRecommendedProduct?: (product: ChatRecommendedProduct) => void;
}

export default function OrveliaAssistantChat({
  onAddRecommendedProduct,
}: OrveliaAssistantChatProps) {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  const [messages, setMessages] = useState<AssistantChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [addedSkus, setAddedSkus] = useState<Record<string, boolean>>({});
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const formatTime = () =>
    new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop =
        scrollContainerRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSendMessage = (customPrompt?: string) => {
    const text = (customPrompt ?? inputValue).trim();
    if (!text || isTyping) return;

    const userMsg: AssistantChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      textAr: text,
      textEn: text,
      timestamp: formatTime(),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customPrompt) setInputValue("");
    setIsTyping(true);

    setTimeout(() => {
      const reply = buildAssistantReply(text);
      const botMsg: AssistantChatMessage = {
        id: `bot-${Date.now() + 1}`,
        role: "assistant",
        textAr: reply.textAr,
        textEn: reply.textEn,
        timestamp: formatTime(),
        recommendedProduct: reply.recommendedProduct,
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 550);
  };

  const handleStartConversation = () => {
    if (messages.length > 0) return;
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        role: "assistant",
        textAr:
          "مرحباً بكِ في مساعد ORVELIA ✨ أخبريني بنوع بشرتك أو النتيجة التي تبحثين عنها، وسأرشح لكِ الروتين والدرجة الأنسب فوراً.",
        textEn:
          "Welcome to ORVELIA Assistant ✨ Tell me your skin type or desired result, and I will recommend the best routine and shade right away.",
        timestamp: formatTime(),
      },
    ]);
  };

  const handleResetChat = () => {
    setMessages([]);
    setInputValue("");
    setIsTyping(false);
  };

  const handleQuickAdd = (product: ChatRecommendedProduct) => {
    setAddedSkus((prev) => ({ ...prev, [product.sku]: true }));
    onAddRecommendedProduct?.(product);
  };

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="mx-auto flex w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-emerald-500/20 bg-[#f8fcfb] text-[#102c2b] shadow-2xl transition-colors duration-500 dark:border-[#CDA434]/35 dark:bg-[#071716] dark:text-white"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 bg-white/80 px-5 py-4 backdrop-blur-xl dark:border-white/10 dark:bg-[#041110]/90 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:border-[#CDA434]/50 dark:bg-gradient-to-br dark:from-[#CDA434]/20 dark:to-emerald-500/20 dark:text-[#CDA434]">
            <Bot className="h-5 w-5" />
            <span className="absolute -bottom-0.5 -end-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-500 dark:border-[#041110] dark:bg-emerald-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-black sm:text-lg">
                {isArabic ? "مساعد ORVELIA الذكي" : "ORVELIA Smart Assistant"}
              </h2>
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-black text-emerald-700 dark:border-emerald-400/40 dark:text-emerald-300">
                {isArabic ? "متصل الآن" : "ONLINE"}
              </span>
            </div>
            <p className="text-xs text-gray-500 dark:text-slate-400">
              {isArabic
                ? "استشارات البشرة واختيار المنتجات والدرجات المناسبة"
                : "Personalized skincare advice, shade matching & product picks"}
            </p>
          </div>
        </div>

        {messages.length > 0 && (
          <button
            type="button"
            onClick={handleResetChat}
            className="inline-flex items-center gap-1.5 rounded-xl border border-gray-300 bg-white px-3.5 py-2 text-xs font-extrabold text-gray-700 transition hover:border-emerald-500 hover:text-emerald-700 dark:border-white/15 dark:bg-white/5 dark:text-slate-300 dark:hover:border-[#CDA434]/50 dark:hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{isArabic ? "محادثة جديدة" : "New Chat"}</span>
          </button>
        )}
      </div>

      {/* Chat Body */}
      <div
        ref={scrollContainerRef}
        className="flex min-h-[400px] max-h-[520px] flex-1 flex-col justify-between overflow-y-auto p-5 sm:p-6"
      >
        {messages.length === 0 ? (
          <div className="my-auto flex flex-col items-center text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 shadow-lg dark:border-[#CDA434]/45 dark:bg-[#CDA434]/10 dark:text-[#CDA434]">
              <Sparkles className="h-8 w-8" />
            </div>

            <h3 className="mt-4 text-xl font-black sm:text-2xl">
              {isArabic
                ? "ابدئي محادثتك مع خبير الجمال الذكي"
                : "Start Your Conversation with ORVELIA AI"}
            </h3>

            <p className="mt-2 max-w-md text-xs leading-relaxed text-gray-600 dark:text-slate-300 sm:text-sm">
              {isArabic
                ? "اسألي عن روتين العناية المناسب لبشرتك، أفضل سيروم، أو اختاري أحد الأسئلة السريعة بالأسفل."
                : "Ask about your skincare routine, ideal serums, or pick a quick topic below to start."}
            </p>

            <button
              type="button"
              onClick={handleStartConversation}
              className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-3 text-xs font-black text-white shadow-xl shadow-emerald-500/25 transition hover:opacity-95 dark:from-[#CDA434] dark:to-emerald-400 dark:text-slate-950 dark:shadow-none sm:text-sm"
            >
              <Wand2 className="h-4 w-4" />
              <span>{isArabic ? "ابدأ المحادثة الآن" : "Start Conversation"}</span>
            </button>

            <div className="mt-7 grid w-full grid-cols-1 gap-2.5 sm:grid-cols-2">
              {QUICK_START_PROMPTS.map((qp) => (
                <button
                  key={qp.id}
                  type="button"
                  onClick={() =>
                    handleSendMessage(isArabic ? qp.promptAr : qp.promptEn)
                  }
                  className="rounded-2xl border border-gray-200 bg-white/80 px-4 py-3 text-start text-xs font-extrabold text-gray-800 shadow-sm transition hover:border-emerald-500 hover:bg-white dark:border-white/10 dark:bg-[#041110]/80 dark:text-slate-200 dark:hover:border-[#CDA434]/50 dark:hover:bg-white/[0.04]"
                >
                  {isArabic ? qp.labelAr : qp.labelEn}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <AnimatePresence initial={false}>
              {messages.map((msg) => {
                const isUser = msg.role === "user";
                const rec = msg.recommendedProduct;
                const finalPrice = rec
                  ? Math.round(
                      rec.originalPriceEgp * (1 - rec.discountPct / 100)
                    )
                  : 0;

                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex items-start gap-3 ${
                      isUser ? "flex-row-reverse" : "flex-row"
                    }`}
                  >
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                        isUser
                          ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:border-emerald-400/40 dark:text-emerald-300"
                          : "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:border-[#CDA434]/40 dark:bg-[#CDA434]/15 dark:text-[#CDA434]"
                      }`}
                    >
                      {isUser ? (
                        <User className="h-4 w-4" />
                      ) : (
                        <Bot className="h-4 w-4" />
                      )}
                    </div>

                    <div
                      className={`max-w-[82%] space-y-3 rounded-2xl border px-4 py-3 text-xs leading-relaxed sm:text-sm ${
                        isUser
                          ? "border-emerald-500/30 bg-emerald-500/15 text-gray-900 dark:text-white"
                          : "border-gray-200 bg-white text-gray-800 dark:border-white/10 dark:bg-[#041110]/90 dark:text-slate-100"
                      }`}
                    >
                      <p>{isArabic ? msg.textAr : msg.textEn}</p>

                      {rec && (
                        <div className="flex flex-col gap-3 rounded-2xl border border-emerald-500/25 bg-[#f8fcfb] p-3 dark:border-[#CDA434]/30 dark:bg-[#071716] sm:flex-row sm:items-center">
                          <div className="relative h-20 w-full shrink-0 overflow-hidden rounded-xl sm:w-20">
                            <img
                              src={rec.imageUrl}
                              alt={isArabic ? rec.nameAr : rec.nameEn}
                              className="h-full w-full object-cover"
                            />
                            <span className="absolute top-1 start-1 inline-flex items-center gap-0.5 rounded-full bg-rose-600 px-1.5 py-0.5 text-[10px] font-black text-white">
                              <Tag className="h-2.5 w-2.5" />-{rec.discountPct}%
                            </span>
                          </div>

                          <div className="flex-1 space-y-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono text-[10px] font-bold text-emerald-700 dark:text-[#CDA434]">
                                {rec.sku}
                              </span>
                              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-gray-600 dark:text-slate-300">
                                <span
                                  className="h-2.5 w-2.5 rounded-full"
                                  style={{ backgroundColor: rec.swatchHex }}
                                />
                                {isArabic ? rec.shadeAr : rec.shadeEn}
                              </span>
                            </div>

                            <div className="text-xs font-black text-gray-900 dark:text-white">
                              {isArabic ? rec.nameAr : rec.nameEn}
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                              <div className="flex items-baseline gap-1.5">
                                <span className="text-sm font-black text-emerald-600 dark:text-emerald-400">
                                  {finalPrice} {isArabic ? "ج.م" : "EGP"}
                                </span>
                                <span className="text-[11px] text-gray-400 line-through dark:text-slate-500">
                                  {rec.originalPriceEgp}
                                </span>
                              </div>

                              <button
                                type="button"
                                onClick={() => handleQuickAdd(rec)}
                                className="inline-flex items-center gap-1 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-3 py-1.5 text-[11px] font-black text-white transition hover:opacity-95 dark:from-[#CDA434] dark:to-emerald-400 dark:text-slate-950"
                              >
                                {addedSkus[rec.sku] ? (
                                  <>
                                    <CheckCircle2 className="h-3.5 w-3.5" />
                                    <span>
                                      {isArabic ? "تمت الإضافة" : "Added"}
                                    </span>
                                  </>
                                ) : (
                                  <>
                                    <ShoppingBag className="h-3.5 w-3.5" />
                                    <span>
                                      {isArabic ? "أضيفي للسلة" : "Add to Bag"}
                                    </span>
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="text-[10px] text-gray-400 dark:text-slate-500">
                        {msg.timestamp}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {isTyping && (
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-[#CDA434]">
                <Bot className="h-4 w-4 animate-pulse" />
                <span>
                  {isArabic
                    ? "مساعد ORVELIA يكتب الرد..."
                    : "ORVELIA Assistant is typing..."}
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="border-t border-gray-200 bg-white/90 p-4 backdrop-blur-xl dark:border-white/10 dark:bg-[#041110]/95 sm:px-6"
      >
        <div className="flex items-center gap-2.5">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={
              isArabic
                ? "اكتبي سؤالك عن البشرة أو المنتجات هنا..."
                : "Ask about skincare, shades, or products..."
            }
            className="flex-1 rounded-2xl border border-gray-300 bg-[#f8fcfb] px-4 py-3 text-xs font-bold text-gray-900 placeholder:text-gray-400 focus:border-emerald-500 focus:outline-none dark:border-white/15 dark:bg-[#071716] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#CDA434] sm:text-sm"
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isTyping}
            className="inline-flex items-center gap-1.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 px-5 py-3 text-xs font-black text-white transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-40 dark:from-[#CDA434] dark:to-emerald-400 dark:text-slate-950 sm:text-sm"
          >
            <span>{isArabic ? "إرسال" : "Send"}</span>
            <Send className="h-4 w-4" />
          </button>
        </div>
      </form>
    </section>
  );
}