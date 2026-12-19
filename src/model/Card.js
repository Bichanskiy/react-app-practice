/*
    location:
    bottom - только заспавненая карточка внизу
    plus - карточка в поле плюс
    minus - карточка в поле минус
*/
export class Card {
    id = ""
    title = ""
    weight = ""
    location = ""

    constructor(title, weight){
        this.title = title
        this.weight = weight
        this.location = "bottom"
        this.id = "card_" + new Date().getTime()
    }
}