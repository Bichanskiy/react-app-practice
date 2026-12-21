import {useCards, useUpdateCardLocation} from "../hooks/useCards.js";
import {SectionHeader, TotalWeight} from "./TopSectionStyle.jsx";
import {CardItem} from "../bottom/CardItem.jsx";
import {Container} from "./PlusSectionStyle.jsx";


export const PlusSection = () => {
    const {data: cards = []} = useCards()
    const updateCardLocation = useUpdateCardLocation()

    const count = () => {
        let count = 0
        const plusCards = cards.filter(card => card.location === "plus");
        for (let i = 0; i < plusCards.length; i++) {
            count += Number(plusCards[i].weight)
        }
        return count
    }

    const dropCard = (e) => {
        const cardId = e.dataTransfer.getData("cardId");

        updateCardLocation.mutate({id: cardId, newLocation: "plus"});
    }

    return (
        <Container
            onDragOver={(e)=> e.preventDefault()}
            onDrop={(e) => dropCard(e)}
        >
            <SectionHeader>
                <h2>Плюсы</h2>
                <TotalWeight>{count()}</TotalWeight>
            </SectionHeader>
            {cards.filter(card => card.location === "plus")
                .map(card => (
                    <CardItem
                        key={card.id}
                        id={card.id}
                        title={card.title}
                        weight={card.weight}
                    />
                ))}
        </Container>
    )
}