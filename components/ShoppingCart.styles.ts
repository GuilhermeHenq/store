import styled from "styled-components";


export const Carrinho = styled.div<{ $hasItems: boolean }>`
  flex: 1;
  padding: 16px;
  border-radius: 12px;
  background: #f9f9f9;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

  border: ${(props) =>
    props.$hasItems ? "2px solid #2d1fc4" : "2px solid transparent"};
  transition: border 0.3s ease-in-out;
`;

export const Lista = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  color: #333333;

  li {
    margin-bottom: 8px;
  }
`;

export const Total = styled.p`
  font-weight: bold;
  margin-top: 16px;
  font-size: 1.2rem;
  color: #343434;
`;

export const Title = styled.h1`
  font-weight: bold;
  margin-top: 16px;
  font-size: 1.2rem;
  color: #000;
`;

export const Span = styled.span`
  margin-top: 8px;
  color: #000;
`;
