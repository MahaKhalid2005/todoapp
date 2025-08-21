export default function Message(){
    function handleClick(){
        console.log ("There is no secret");

    }
    return <button onClick={handleClick}>Click to reveal a secret</button>
}