import React from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

let image1 = React.createElement(
    "img",
    {
        src: "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp",
        width: "180px",
        height: "180px"
    }
);

let price1 = React.createElement(
    "p",
    null,
    "Price: $9.99"
);

let rating1 = React.createElement(
    "p",
    null,
    "Rating: ⭐ 2.56"
);

let description1 = React.createElement(
    "p",
    null,
    "The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects."
);

let card1 = React.createElement(
    "div",
    { className: "card" },
    image1,
    price1,
    rating1,
    description1
);

let image2 = React.createElement(
    "img",
    {
        src: "https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/1.webp",
        width: "180px",
        height: "180px"
    }
);

let price2 = React.createElement(
    "p",
    null,
    "Price: $19.99"
);

let rating2 = React.createElement(
    "p",
    null,
    "Rating: ⭐ 2.86"
);

let description2 = React.createElement(
    "p",
    null,
    "The Eyeshadow Palette with Mirror offers a versatile range of eyeshadow shades."
);

let card2 = React.createElement(
    "div",
    { className: "card" },
    image2,
    price2,
    rating2,
    description2
);

let image3 = React.createElement(
    "img",
    {
        src: "https://cdn.dummyjson.com/product-images/beauty/powder-canister/1.webp",
        width: "180px",
        height: "180px"
    }
);

let price3 = React.createElement(
    "p",
    null,
    "Price: $14.99"
);

let rating3 = React.createElement(
    "p",
    null,
    "Rating: ⭐ 4.64"
);

let description3 = React.createElement(
    "p",
    null,
    "The Powder Canister is a finely milled setting powder designed to set makeup and control shine."
);

let card3 = React.createElement(
    "div",
    { className: "card" },
    image3,
    price3,
    rating3,
    description3
);

let container = React.createElement(
    "div",
    { className: "container" },
    card1,
    card2,
    card3
);

createRoot(document.getElementById("root")).render(container);