import styled from "styled-components";
import { Select } from "@mui/material";

export const Label = styled.label`
  display: inline-block;
  color: black;
  width: 100%;
  color: #000000;
  font-weight: 500;
  font-size: 1.125rem;
  line-height: 1.375rem;
  margin-bottom: 0.6rem;
`;
export const SelectMaterial = styled(Select)`
  width: 100%;
  border: 2px solid #d9d9d9;
  height: 3.2rem;
  border-radius: 4px;
  font-weight: 500;
  font-size: 1.125rem;
  line-height: 1.375rem;
  &.invalid {
    border-color: #ac6e8e;
  }

  > .MuiInputBase-input {
    font-weight: 500;
    font-size: 1.125rem;
    line-height: 2rem;
    height: 100%;
    color: #000000;
    padding: 1rem;
  }

  fieldset {
    border: none;
  }
`;
