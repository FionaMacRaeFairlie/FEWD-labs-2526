const FoodItem = ({ food }) => {
    // const name = food.available ? food.name :
    //     <span style={{ color: 'red' }}>
    //         {food.name}
    //     </span>;

    return (
        <tr style={{ backgroundColor: food.category === "drinks" ||food.category === "pudding" ||food.category === "snack"  ? 'aliceblue' : 'mintcream' }}>
            <td style={{ padding:'5px'}}>{food.name}</td>
            <td style={{ padding:'5px'}}>{food.description}</td>
            <td style={{ padding:'5px'}}>{food.price} </td>
        </tr>
    );
};
export default FoodItem;
