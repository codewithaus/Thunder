


// const element = document.createElement('h1');
// element.textContent = "Hello Coder Army!";
// element.id = "First";
// element.className = "second";
// element.style.backgroundColor = "brown";
// element.style.fontSize =  "100px";
// element.style.color = "pink";


// const element2 = document.createElement('h2');
// element2.textContent = "Hello Coder Army!";
// element2.id = "Third";
// element2.className = "fourth";
// element2.style.backgroundColor = "purple";
// element2.style.fontSize =  "70px";
// element2.style.color = "green";


// const React = {
//     createElement: function(tag, attribute, children){
    
//         const element = document.createElement(tag);
//         element.textContent = children;

//         for(const key in attribute){
//             if(key == "style"){
//                 Object.assign(element.style, attribute.style);
//             }
//             else
//             element[key] = attribute[key];
//         }

//         return element;
//     }
// }

// const ReactDOM = {
//     render: function(child, parent){
//         parent.append(child);
//     }
// }

const React = {
    createElement: function(tag, attributes, children){
        return {
            type: tag,
            props: {
                ...attributes,
                children
            }
        }
    }
}

const ReactDOM = {
    render: function(reactElement, parent){
        const element = document.createElement(reactElement.type)

        for(const key in reactElement.props){
            if(key=="style"){
                Object.assign(element.style, reactElement.props.style);
            }
            else if(key=="children"){
                element.textContent = reactElement.props.children;
            }
            else{
                element[key] = reactElement.props[key];
            }
        }

        parent.innerHTML = "";
        parent.append(element);
    }
}

const element = React.createElement("h1", {id:"first", className:"second", style: {backgroundColor: "brown", fontSize: "100px", color: "pink"}}, "Hello Coder Army!!");
const element2 = React.createElement("h2", {id:"third", className:"second", style: {backgroundColor: "purple", fontSize: "70px", color: "green"}}, "Ki haal hai");

const root = document.querySelector('#root');
ReactDOM.render(element2,root);
ReactDOM.render(element,root);