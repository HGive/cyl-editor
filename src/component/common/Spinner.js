import styled, { keyframes } from "styled-components";

// 로딩 애니메이션
const spinAnimation = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;

// 원형 로딩 UI
export const Spinner = styled.div`
  display: inline-block;
  width: 16px;
  height: 16px;
  border: 2px solid rgb(255, 255, 255);
  border-top: 2px solid rgb(61, 122, 255); /* 상단에 파란색 */
  border-radius: 50%;
  animation: ${spinAnimation} 1s linear infinite;
  margin-right: 3px; /* 텍스트와 간격 */
`;