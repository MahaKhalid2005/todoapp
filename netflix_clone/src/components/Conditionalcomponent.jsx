import Welcome from "./Welcome"
import Code from "./Code"

export default function Conditionalcomponent(){
    // const display = true;
    // if(display){
    //     return <div> <h3>This is a conditional component</h3> </div>
    // }else{
    //     return <div> <h3>Code Everyday</h3></div>
    // }
//    if(display){
//     return <Welcome/>
//    }else{
//     return <Code/>
//    }

// let messageOne = <h1>This is message 1</h1>;
// let messageTwo = <h1>This is message 2</h1>;
// const display = false;
// if(display){
//     return messageOne;
// }else{
//     return messageTwo;
// }


//  let message;
//  const display = false;
//  if(display){
//     message  = <h1>This is message 1</h1>;
//  }else{
//      message = <h1>This is message 2</h1>;
//  }
//  return message;

//  const display = false;
//   return display ? <h1>Message 1</h1>:<h2>Message 2</h2>; 
 const display = false;
  return display ? <Welcome/>:<Code/>; 

}
