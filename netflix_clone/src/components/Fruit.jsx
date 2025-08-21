export default function fruit({name,price,emoji,soldout}){
    return <>
        {/* {emoji} {name} {price} */}
        {/* {price > 5 ? <li>{emoji} {name} {price}</li>: "" } */}
        <li>{emoji} {name} {price} {soldout ? "Soldout":""}</li>
        </>
}