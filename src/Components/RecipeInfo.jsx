

const RecipeInfo = ({ id, image, price, reuedIng}) => {

    return (
        <div>
            { 
            price ? (
                <li className="main-list" key={id}>
                    <img 
                        className="icons"
                        src = {image}
                    alt = {/* Add something */}
                    />
                    {name}
                    {price != null ? `$${price} USD` : null}
                </li>
            ) : null 
            }
        </div>
    )

}

export default RecipeInfo