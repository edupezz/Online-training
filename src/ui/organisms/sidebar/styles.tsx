import styled from "styled-components";

interface ContainerProps {
  open: boolean;
}

export const Button = styled.button`
  background: #000000;
  border: none;
  color: #fff;
  width: 100%;
  border-radius: 5px;
  font-size: 0.8rem;
  margin: 0 0 1.5rem 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  div {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    width: 100%;
  }
  span {
    padding: 0 1rem 0 0.7rem;
  }
  &:hover {
    span {
      color: #f2be2b;
      font-weight: bold;
    }
    svg circle {
      fill: #f2be2b;
    }
    svg path {
      fill: #f2be2b;
    }
  }
`;

export const ImageLogo = styled.img`
  width: 9rem;

  @media (max-width: 899px) {
    display: none;
  }
`;

export const AdminButton = styled.button`
  background-color: #0a1f5b;
  border: none;
  border-radius: 100px;
  padding: 0.3rem 1.5rem 0.2rem 0.3rem;
  margin: 0 0 0rem 0;
  display: flex;
  align-items: center;
  color: #fff;
  font-weight: 500;
  img {
    width: 3rem;
    height: 3rem;
    margin: 0 0.5rem 0 0;
  }
`;

export const Container = styled.div<ContainerProps>`
  display: flex;
  position: absolute;
  left: ${(props) => (props.open ? "0px" : "-208px")};
  width: 200px;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  background-color: #0b1435;
  padding: 4.25rem 0.25rem 1.25rem;
  z-index: 3;
  height: 100vh;

  @media (min-width: 600px) {
    position: relative;
    left: 0;
    width: ${(props) => (props.open ? "200px" : "80px")};
  }

  @media (min-width: 900px) {
    width: 200px;
    padding: 4.25rem 1.5rem 1.25rem;
  }
`;

export const Menu = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #0b1435;
  position: fixed;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 50%;
  top: 0.5rem;
  left: 1rem;
  z-index: 5;
  cursor: pointer;

  @media (min-width: 600px) {
    position: relative;
    top: 0rem;
    left: 0rem;
  }

  @media (min-width: 900px) {
    display: none;
  }
`;
