import styled from "styled-components";

export const Card = styled.div<{ $ativo: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease-in-out;

  border: ${(props) =>
    props.$ativo ? "2px solid #2d1fc4" : "2px solid transparent"};

  ${(props) =>
    props.$ativo &&
    `
      box-shadow: 0 0 12px rgba(20, 20, 184, 0.3);
    `}
`;

export const Imagem = styled.img`
  width: 120px;
  height: auto;
  object-fit: contain;
`;

export const Titulo = styled.h4`
  margin: 8px 0 4px;
  color: #000;
`;

export const Preco = styled.p`
  font-weight: bold;
  margin-bottom: 12px;
  color: #383838;
`;

export const Controles = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
`;

export const NumeroItem = styled.span`
  color: #000;
`;

export const Botao = styled.button`
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 50%;
  background: #2d1fc4;
  color: #fff;
  font-weight: bold;
  cursor: pointer;

  &:disabled {
    background: #ccc;
    cursor: not-allowed;
  }
`;
