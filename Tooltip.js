export default class Tooltip {
    #red;
    #green;
    #blue;
    #tooltipTexts;
    constructor(tooltipTexts) {
        this.#tooltipTexts = tooltipTexts;
        this.#red = document.querySelector(".red");
        this.#green = document.querySelector(".green");
        this.#blue = document.querySelector(".blue");
        const divArr = [this.#red, this.#green, this.#blue];
        divArr.forEach((el) => {
            el.addEventListener("mouseenter", this.#showTooltip.bind(this, el));
            el.addEventListener("mouseleave", this.#hideTooltip.bind(this, el));
        })
    }

    #showTooltip(param) {
        const span = document.createElement("span");
        span.classList.add("tooltip");
        span.innerText = this.#tooltipText(param);
        param.appendChild(span);
    }

    #tooltipText(param) {
        switch (param) {
            case this.#red:
                return this.#tooltipTexts.redDiv;
                break;
            case this.#green:
                return this.#tooltipTexts.greenDiv;
                break;
            default:
                return this.#tooltipTexts.blueDiv;
        }
    }

    #hideTooltip(param) {
        const childArr = param.children;
        childArr[0].remove();
    }
}