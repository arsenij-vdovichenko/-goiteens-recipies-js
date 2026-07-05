function Item({name, time, servings, calories, difficulty, image}){
return <li>
    <h1>{name}</h1>
    <p>{time}</p>
    <p>{servings}</p>
    <p>{calories}</p>
    <p>{difficulty}</p>
    <img src={image} alt="image" />
</li>
}
export default Item