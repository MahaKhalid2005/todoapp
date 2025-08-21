
import './Home.css'

function Home(props){
  return (
    <div className='home'>
        <h1>Hello Snow! {props.name} {props.message} {props.emoji}</h1>
    </div>
  )
}

export default Home