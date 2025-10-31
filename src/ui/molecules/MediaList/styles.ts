import styled from "styled-components";

export const List = styled.ul`
  display: "flex";
  width: "100%";
`;

export const ListItem = styled.li`
  background: #fff;
  border-radius: 8px;
  margin: 0 1rem 1rem 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  &:nth-child(1) {
    margin-left: 0px;
  }
  img {
    width: 1rem;
  }
`;

export const Img = styled.image`
  background: rgba(242, 190, 43, 0.2);
`;

export const Btn = styled.div`
  background-color: #000;
  border: none;
  width: 78%;
  height: 3rem;
  border-radius: 3px;
  color: #fff;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 0.8rem;
  cursor: pointer;
  margin: 0.2rem 0 2.2rem;
`;