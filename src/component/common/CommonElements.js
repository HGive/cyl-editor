/* 전부 삭제 예정 */


import styled from "styled-components";
import { Button as MButton } from "@mui/material";

/** 기본 버튼 */
export const Button = styled(MButton)`
  /* padding: 10px 20px;
  border: 1px solid ${({ theme }) => theme.colors.white[400]};
  border-radius: 5px;
  font-size: 1rem;
  margin: 0px 5px;
  color: ${({ theme }) => theme.colors.black[900]};
  background-color: ${({ theme }) => theme.colors.white[100]};
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background-color: ${({ theme }) => theme.colors.white[200]};
    box-shadow: 0px 0px 5px rgba(0, 0, 0, 0.2);
  }

  &:disabled {
    background-color: ${({ theme }) => theme.colors.gray[300]};
    cursor: not-allowed;
  } */
   margin: 0 3px;
`;

export const ButtonGroup = styled.div`
  display: flex;
  gap: 10px;
`;

/** Text Input */
export const Input = styled.input.attrs({ type: "text" })`
  width:  ${({ width }) => width || "100%"};
  padding: 10px;
  border: 1px solid ${({ theme }) => theme.colors.gray[400]};
  border-radius: 5px;
  font-size: 1rem;
  background-color: ${({ theme }) => theme.colors.white[0]};
  color: ${({ theme }) => theme.colors.black[900]};
  transition: all 0.3s ease;

  &:focus {
    border-color: ${({ theme }) => theme.colors.white[300]};
    box-shadow: 0 0 5px rgba(71, 114, 255, 0.64);
    outline: none;
  }
`;

/** Password Input */
export const PasswordInput = styled.input.attrs({ type: "password" })`
  width: 100%;
  padding: 10px;
  border: 1px solid ${({ theme }) => theme.colors.gray[400]};
  border-radius: 5px;
  font-size: 1rem;
  background-color: ${({ theme }) => theme.colors.white[0]};
  color: ${({ theme }) => theme.colors.black[900]};
  transition: all 0.3s ease;

  &:focus {
    border-color: ${({ theme }) => theme.colors.white[300]};
    box-shadow: 0 0 5px rgba(76, 175, 80, 0.5);
    outline: none;
  }
`;

/** Radio Input */
export const RadioInput = styled.input.attrs({ type: "radio" })`
  width: auto;
  height: auto;
  margin-right: 10px;
  accent-color: ${({ theme }) => theme.colors.white[500]};
  cursor: pointer;
`;

/** Checkbox Input */
export const CheckboxInput = styled.input.attrs({ type: "checkbox" })`
  width: auto;
  height: auto;
  margin-right: 10px;
  accent-color: ${({ theme }) => theme.colors.white[500]};
  cursor: pointer;
`;

/** File Input */
export const FileInput = styled.input.attrs({ type: "file" })`
  padding: 5px;
  border: none;
  background-color: transparent;
  color: ${({ theme }) => theme.colors.gray[800]};
  cursor: pointer;

  &::-webkit-file-upload-button {
    padding: 5px 15px;
    font-size: 0.9rem;
    border: 1px solid ${({ theme }) => theme.colors.gray[600]};
    background-color: ${({ theme }) => theme.colors.white[500]};
    color: #fff;
    border-radius: 10px;
    cursor: pointer;
  }
  &::-webkit-file-upload-button:hover {
    box-shadow: 0 0 5px rgba(67, 126, 253, 0.5);
  }
`;

/** 텍스트 에어리어 */
export const TextArea = styled.textarea`
  width: 100%;
  padding: 10px;
  border: 1px solid ${({ theme }) => theme.colors.gray[400]};
  border-radius: 5px;
  font-size: 1rem;
  background-color: ${({ theme }) => theme.colors.white[0]};
  color: ${({ theme }) => theme.colors.black[900]};
  resize: vertical;
  transition: all 0.3s ease;

  &:focus {
    border-color: ${({ theme }) => theme.colors.white[300]};
    box-shadow: 0 0 5px rgba(38, 70, 255, 0.5);
    outline: none;
  }
`;

/** Select */
export const Select = styled.select`
  width: 100%;
  padding: 10px;
  margin-top: 8px;
  border: 1px solid ${({ theme }) => theme.colors.gray[400]};
  border-radius: 5px;
  font-size: 1rem;
  background-color: ${({ theme }) => theme.colors.white[0]};
  color: ${({ theme }) => theme.colors.black[900]};
  transition: all 0.3s ease;

  &:focus {
    border-color: ${({ theme }) => theme.colors.white[300]};
    box-shadow: 0 0 5px rgba(48, 120, 255, 0.6);
    outline: none;
  }
`;

/** Link */
export const Link = styled.a`
  text-decoration: none;
  color: ${({ theme }) => theme.colors.white[500]};
  cursor: pointer;

  &:hover {
    text-decoration: underline;
    color: ${({ theme }) => theme.colors.white[700]};
  }
`;

/** Form */
export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

/** Label */
export const Label = styled.label`
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.black[900]};
`;

/** FlexDivHor */
export const FlexDivHor = styled.div`
  display: flex;
  align-items: center;
  margin: 10px 0;

  label {
    width: 20%; /* label의 고정 너비 */
    text-align: left; /* 텍스트 오른쪽 정렬 */
    /* margin-right: 10px; */
  }

  input {
    flex: 1; /* input이 남은 공간을 채우도록 */
  }
`;

/** FlexDivVer */
export const FlexDivVer = styled.div`
  display: flex;
  flex-direction:column;
  justify-content: center;
  align-items: center;
  gap: 3px;
`;

/** FlexLabel */
export const FlexLabel = styled.label`
  display: flex;
  align-items: center;
`;
