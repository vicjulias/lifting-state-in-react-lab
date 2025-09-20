// src/components/Ingredient/Ingredient.jsx
const Ingredient = (props) => {
  const { ingredient, stack, onClick } = props;

  return (
    <li style={{ backgroundColor: ingredient.color }}>
      <span>{ingredient.name}</span>
      {stack ? (
        <button onClick={onClick}>X</button>
      ) : (
        <button onClick={onClick}>+</button>
      )}
    </li>
  );
};

export default Ingredient;