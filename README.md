# 장바구니 웹 애플리케이션

React와 Vite를 사용한 모듈화된 장바구니 시스템입니다.

## 주요 기능

- ✅ 개별/전체 상품 선택 기능
- 🔢 수량 증감 기능 (최소 1개 유지)
- 💰 실시간 금액 계산 (상품금액 + 배송비)
- 🚚 배송비 자동 계산 (5만원 미만 시 3천원)
- 💾 localStorage 기반 데이터 영속성
- 📱 반응형 디자인 (데스크톱/태블릿/모바일)
- 🎨 깔끔한 UI/UX

## 프로젝트 구조

```
src/
├── pages/CartPage/          # 메인 페이지
├── components/Cart/         # 장바구니 컴포넌트들
│   ├── CartItem/           # 개별 상품 컴포넌트
│   └── CartSummary/        # 결제 정보 컴포넌트
├── hooks/useCartData.js     # 장바구니 데이터 관리 훅
├── services/               # localStorage 서비스
├── utils/cartUtils.js      # 계산 유틸리티
└── styles/                 # 글로벌 스타일
```

## 설치 및 실행

```bash
npm install
npm run dev
```

## 기술 스택

- React 18
- Vite
- CSS3 (반응형 디자인)
- localStorage

## 개발 환경

- Node.js 16+
- npm 또는 yarn