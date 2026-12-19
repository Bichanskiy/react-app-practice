import {BottomSection} from "./bottom/BottomSection.jsx";
import {TopSection} from "./top/TopSection.jsx";
import styled from "styled-components";

const MainCointainer = styled.div`
    display: flex;
    flex-direction: column;
    height: 98vh;
    background-color: #f8fafc;
`;

function App() {
  return (
      <MainCointainer>
          <TopSection />
        <BottomSection />
      </MainCointainer>
  )
}


export default App
