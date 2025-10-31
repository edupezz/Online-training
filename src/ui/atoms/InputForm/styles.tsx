import styled from "styled-components";

export const Label = styled.label`
  display: inline-block;
  width: 100%;
  font-weight: 500;
  font-size: 1.125rem;
  line-height: 1.375rem;
  margin-bottom: 0.6rem;
`;
export const Input = styled.input`
  color: currentColor;
  width: 96%;
  border: none;
  height: 3.2rem;
  font-weight: 500;
  font-size: 1.125rem;
  line-height: 1.375rem;
  &.invalid {
    border-color: #ac6e8e;
  }
`;
