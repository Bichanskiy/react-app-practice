import styled from "styled-components";

export const Card = styled.span`
    display: flex;
    align-items: center;
    gap: 10px;
    width: fit-content;
    padding: 10px 14px;
    background-color: #e2e8f0;
    color: #1e293b;
    border: 1px solid #cbd5e1;
    border-radius: 10px;
    font-size: 15px;
    cursor: grab;
`;

export const WeightBadge = styled.span`
    min-width: 24px;
    height: 24px;
    padding: 0 6px;
    display: inline-flex;
    justify-content: center;
    align-items: center;
    border-radius: 12px;
    background-color: #cbd5e1;
    color: #0f172a;
    font-weight: bold;
    font-size: 13px;
`;