import {CreateCard} from "./CreateCard.jsx";
import {useCards, useUpdateCardLocation} from "../hooks/useCards.js";
import {CardItem} from "./CardItem.jsx";
import {CardsRow, Container} from "./BottomSectionStyle.jsx";

export const BottomSection = () => {
    const {data: cards = []} = useCards()

    const setBottomLocation = useUpdateCardLocation()

    const onBottomDrop = (e) => {
        const cardId = e.dataTransfer.getData("cardId")
        setBottomLocation.mutate({id: cardId, newLocation: "bottom"})
    }

    return (
        <Container
            onDragOver={(e)=> e.preventDefault()}
            onDrop={(e)=> onBottomDrop(e)}
        >
            <h4>Пул карточек</h4>
            <CardsRow>
                {
                    cards.filter(card => card.location == "bottom")
                        .map(card => (
                            <CardItem
                                key={card.id}
                                id={card.id}
                                title={card.title}
                                weight={card.weight}
                            />
                        ))
                }
            </CardsRow>
            <CreateCard/>
        </Container>
    )
}