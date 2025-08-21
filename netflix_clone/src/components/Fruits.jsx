import Fruit from "./Fruit";


export default function Fruits() {
//   const fruits = ['Apple', 'Mango', 'Banana', 'Lychee'];
const fruits = [{name:"Apple",price:10,emoji:"🍎", soldout: false},
    {name:"Mango",price:4,emoji:"🥭", soldout: true},
    {name:"Watermelon",price:150,emoji:"🍉", soldout: true},
    {name:"Pineapple",price:70,emoji:"🍍", soldout: false}
];
  return (
    <div>
      <ul>
        {fruits.map(fruit=>
        // <li>{fruit.name} {fruit.emoji}  ${fruit.price}</li>
        <Fruit name={fruit.name} price={fruit.price} emoji={fruit.emoji} soldout={fruit.soldout}/>
        )}
      </ul>
    </div>
  );
}