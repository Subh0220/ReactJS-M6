// import ReactDOM from "react-dom/client";
// let r = ReactDOM.createRoot(document.getElementById("root"));
// console.log(r);
// r.render(<h1>Hello ReactJS</h1>)


//                       or


// import { createRoot } from "react-dom/client";
// createRoot(document.getElementById("root")).render(<h1>Hello ReactJS</h1>)



//Element Creation in ReactJS :-
//Syntax - 1.React.createElement(element, properties/attributes, children)

// import React from "react";
// import { createRoot } from "react-dom/client";
// let element1 = React.createElement("h1", null, "Hii !! ReactJS");
// let element2 = React.createElement("h2", null, "ReactJS is a library of JavaScript");
// let container = React.createElement("div", null, element1,element2);
// createRoot(document.getElementById("root")).render(container)














// import { createRoot } from "react-dom/client";
// import { createElement } from "react";

// createRoot(document.getElementById("root")).render(
//     createElement(
//         "div",
//         {
//             style:{
//                 border:"2px solid",
//                 width:"500px",
//                 display:"flex",
//                 flexDirection:"column",
//                 alignItems:"center"
//             }
//         },
//         createElement(
//             "img",
//             {
//                 src:"https://pixabay.com/photos/nature-flower-orange-flower-10414805/"
//             }
//         ),
//         createElement(
//             "h1",
//             null,
//             "User XYZ"
//         ),
//         createElement(
//             "h2",
//             null,
//             "React Developer"
//         )
//     )
// )



//How to write the above logic in JSX(JavaScript XML) format:-

// import { createRoot } from "react-dom/client";
// createRoot(document.getElementById("root")).render(
// <div>
//     <img src="https://pixabay.com/photos/nature-flower-orange-flower-10414805/"/>
//     <h1>User XYZ</h1>
//     <h2>React Developer</h2>
// </div>)


//Program which follows all rules of JSX (includes what types of parent element used):-
import { createRoot } from "react-dom/client";
import React from "react";
// let element = (
//     <div>
//         <form>
//             <label htmlFor="">Name :</label>
//             <input type="text" name="" id="" />
//         </form>
//         <ul>
//             <li className="list">list1</li>
//             <li className="list">list2</li>
//             <li className="list">list3</li>
//         </ul>
//     </div>
// );
// createRoot(document.getElementById("root")).render(element);
//                              or
// let element = (
//     <React.Fragment>
//         <form>
//             <label htmlFor="">Name :</label>
//             <input type="text" name="" id="" />
//         </form>
//         <ul>
//             <li className="list">list1</li>
//             <li className="list">list2</li>
//             <li className="list">list3</li>
//         </ul>
//     </React.Fragment>
// );
// createRoot(document.getElementById("root")).render(element);
//                             or
import "./style.css"
let element = (
    <>
        <form>
            <label htmlFor="">Name :</label>
            <input type="text" name="" id="" />
        </form>
        <ul id="items">
            <li className="list">list1</li>
            <li className="list">list2</li>
            <li className="list">list3</li>
        </ul>
    </>
);
createRoot(document.getElementById("root")).render(element);