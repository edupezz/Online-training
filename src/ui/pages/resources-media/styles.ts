import styled from "styled-components";

export const ListItem = styled.li`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1rem;
  height: 358px;
  button {
  }
  h3 {
    font-weight: 600;
    font-size: 22px;
    padding: 0.8rem 1.5rem 1rem;
    position: relative;
    bottom: calc(10% + 3px);
    margin: 2.5rem 0 0 0;
  }
  span {
    background: #e1e1ec;
    border-radius: 20px;
    font-weight: 400;
    color: #737395;
    padding: 0.4rem 0.8rem;
    margin: 0.3rem 0;
    text-align: center;
    display: -webkit-box;
    display: -webkit-flex;
    display: -ms-flexbox;
    display: flex;
    -webkit-flex-direction: row;
    -ms-flex-direction: row;
    flex-direction: row;
    font-size: 1rem;
    -webkit-box-pack: center;
    -webkit-justify-content: center;
    -ms-flex-pack: center;
    justify-content: center;
    position: relative;
    bottom: calc(10% + 3px);
  }
  p {
    color: #373747;
    font-weight: 600;
    font-size: 16px;
    width: 82%;
    margin: 0.8rem 0 0 0;
    position: relative;
    bottom: calc(10% + 3px);
  }
`;

export const BtnModal = styled.button`
  width: 80%;
  height: 3rem;
  border-radius: 5px;
  border: none;
  margin: 0.6rem 0;
  cursor: pointer;
`;
