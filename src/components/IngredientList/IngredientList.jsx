// src/components/IngredientList/IngredientList.jsx
import Ingredient from '../Ingredient/Ingredient';

const IngredientList = (props) => {
  return (
    <ul>
      {props.ingredients.map((ingredient, idx) => (
        <Ingredient
          key={idx}
          ingredient={ingredient}
          stack={false}
          onClick={() => props.addToBurger(ingredient)}
        />
      ))}
    </ul>
  );
};

export default IngredientList;