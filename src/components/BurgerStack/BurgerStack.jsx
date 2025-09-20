// src/components/BurgerStack/BurgerStack.jsx
import Ingredient from '../Ingredient/Ingredient';

const BurgerStack = (props) => {
  return (
    <ul>
      {props.ingredients.length > 0 ? (
        props.ingredients.map((ingredient, idx) => (
          <Ingredient
            key={idx}
            ingredient={ingredient}
            stack={true}
            onClick={() => props.removeFromBurger(ingredient)}
          />
        ))
      ) : (
        <p>No Ingredients</p>
      )}
    </ul>
  );
};

export default BurgerStack;