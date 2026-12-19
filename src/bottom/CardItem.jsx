import {Card, WeightBadge} from "./CardItemStyle.jsx";

export const CardItem = ({id, title, weight}) => {
    return (
        <Card draggable={true}
        onDragStart={
            (e) =>
                e.dataTransfer.setData("cardId", id)
        }>
            <span>{title}</span>
            <WeightBadge>{weight}</WeightBadge>
        </Card>
    )
}