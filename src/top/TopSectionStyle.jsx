import styled from "styled-components";

export const Container = styled.div`
    display: flex;
    flex: 1;
    gap: 16px;
    padding: 16px;
    overflow-y: auto;
`;

export const SectionHeader = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;

    h2 {
        margin: 0;
    }
`;

export const TotalWeight = styled.span`
    font-size: 20px;
    font-weight: bold;
    padding: 4px 12px;
    border-radius: 8px;
    background-color: rgba(0, 0, 0, 0.06);
`;