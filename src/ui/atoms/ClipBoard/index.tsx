import { useCallback, useState } from "react";
import { Container, IconContainer } from "./styles";
import InventoryRoundedIcon from '@mui/icons-material/InventoryRounded';

interface ClipBoardProps {
  value: string;
}

const ClipBoard: React.FC<ClipBoardProps> = ({value}) => {

  const [message, setMessage] = useState('Click to copy')

  const handleClipboard = useCallback((value: string) => {
    let textArea = document.createElement("textarea");
    textArea.value = value;

    textArea.style.top = "0";
    textArea.style.left = "0";
    textArea.style.position = "fixed";
  
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
  
    navigator.clipboard.writeText(textArea.value)
  
    document.body.removeChild(textArea);
    setMessage("Copied!");
    setTimeout(() => {
      setMessage("Click to copy")
    }, 1500)
  }, [])
    
  return (
    <Container onClick={() => handleClipboard(value)}>
      <IconContainer title={message}>
        <InventoryRoundedIcon sx={{ color: "#757575" }} />
      </IconContainer>
    </Container>
  );
}

export { ClipBoard };
