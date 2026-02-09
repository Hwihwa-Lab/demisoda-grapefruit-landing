"use client";

import Navbar from "@/components/Navbar";
import CanvasSequence from "@/components/CanvasSequence";
import ScrollSection from "@/components/ScrollSection";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";

export default function Home() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [isButtonHovered, setIsButtonHovered] = useState(false);

  // 페이지 로드 시 맨 위로 스크롤
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const { scrollYProgress } = useScroll({
    target: pageRef,
    offset: ["start start", "end end"],
  });

  // CTA appears with final section
  const ctaOpacity = useTransform(
    scrollYProgress,
    [0.75, 0.85, 1.0],
    [0, 1, 1]
  );

  const ctaY = useTransform(
    scrollYProgress,
    [0.75, 0.85],
    [30, 0]
  );

  // Gmarket 데미소다 자몽 구매 링크
  const purchaseUrl = "https://item.gmarket.co.kr/Item?goodscode=2518153620&lcd=100000094&NaPm=ct%3Dmlc1zuz4%7Cci%3Dafc0876dbc32f5ffa6ce48f267701dde12b83a1f%7Ctr%3Dslsl%7Csn%3D24%7Chk%3Daa5a31b1589f0d3f0dd7df85d1f36fd90266f21b";

  return (
    <main ref={pageRef} className="relative">
      <Navbar />

      {/* Canvas Background with Image Sequence */}
      <CanvasSequence />

      {/* Scroll-Linked Text Sections - All left-aligned */}
      <div className="relative z-10">
        {/* THE SHIELD (0-20%) */}
        <ScrollSection
          headline="첫 맛은 조금|낯설지도 몰라."
          subtext="단단한 껍질 속에|꼭꼭 숨겨둔 계절.."
          scrollRange={[0, 0.2]}
        />

        {/* THE EXPOSURE (20-50%) */}
        <ScrollSection
          headline="내 마음이 좀|자몽자몽해."
          subtext="빛이 닿으면 투명해지는,|나의 11%."
          scrollRange={[0.2, 0.5]}
        />

        {/* THE FIZZ (50-80%) */}
        <ScrollSection
          headline="톡 숨길 수|없는 리듬."
          subtext="정적 사이로|몽글 피어난 옅은 떨림."
          scrollRange={[0.5, 0.75]}
        />

        {/* THE RESONANCE (75-100%) - Contains Button */}
        <ScrollSection
          headline="아마, 자꾸만|맴돌 거야."
          subtext="쌉쌀함 끝에 남겨둔,|묘한 달콤함."
          scrollRange={[0.75, 1.0]}
          layout="horizontal"
        >
          <a
            href={purchaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#FDFBF7] rounded-xl text-xl font-semibold tracking-normal shadow-lg hover:shadow-xl transition-all duration-300 inline-block"
            style={{
              backgroundColor: isButtonHovered ? '#3D2B1F' : 'rgba(61, 43, 31, 0.8)',
              padding: '18px 56px',
              fontFamily: "'Cafe24 Ssurround', serif",
              lineHeight: '1.2',
              border: '1.5px solid rgba(255,255,255,0.15)',
              minWidth: '320px',
              textAlign: 'center',
              textDecoration: 'none'
            }}
            onMouseEnter={() => setIsButtonHovered(true)}
            onMouseLeave={() => setIsButtonHovered(false)}
          >
            {isButtonHovered ? '지금 데미소다 구매하기' : '11%의 진심 만나기'}
          </a>
        </ScrollSection>
      </div>
    </main>
  );
}
