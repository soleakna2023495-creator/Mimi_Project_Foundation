// function component


// component with props
// export function UserComponent(props){
//     return(
//         // jsx
//         <>
//         <h1 >Name: {props.name}</h1>
//         <h2>Gender: {props.gender}</h2>
//         <hr />
//         <h4>Position: {props.position}</h4>
//         </>
//     )
// }


// external style
import '../styles/test.css'
// using passing props as destructuring
export function UserComponent({name,gender,position}){
    return(
        // jsx
        <>
        <h1 >Name: {name}</h1>
        <h2>Gender: {gender}</h2>
        <hr />
        <h4>Position: {position}</h4>
        </>
    )
}