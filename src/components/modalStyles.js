import styled from 'styled-components'

export const ModalOverlay = styled.div`
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
`

export const TaskModal = styled.section`
  background-color: rgb(30, 30, 30);
  color: whitesmoke;
  padding: 20px;
  min-height: 20vh;
  min-width: 70vh;
  border-radius: 10px;
  position: relative;

  & label {
    display: flex;
    margin-bottom: 10px;
    flex-direction: column;
  }

  & input,
  & select,
  & textarea {
    background-color: rgba(0, 0, 0, 0);
    color: whitesmoke;
    border-radius: 5px;
    border: 1px solid rgb(76, 78, 84);
  }
`

export const ModalCloseButton = styled.button`
  position: absolute;
  top: 12px;
  right: 12px;
  background-color: rgba(0, 0, 0, 0);
  border: none;
  border-radius: 5px;
  color: whitesmoke;
  padding: 7px;

  &:hover {
    background-color: rgb(120, 120, 120);
  }
`
