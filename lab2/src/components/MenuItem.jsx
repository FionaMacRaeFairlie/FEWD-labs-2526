import FoodItem from "./FoodItem";
import MenuCategoryRow from "./MenuCategoryRow.jsx";

const MenuTable = ({ items }) => {

  const rows = [];
  let lastCategory = null;

  let filteredItems = items.filter(item => item.available === "yes");
  let sortedItems = filteredItems.sort((a, b) => a.category.localeCompare(b.category));

  sortedItems.forEach((menuItem) => {
    if (menuItem.category !== lastCategory) {
      rows.push(
        <MenuCategoryRow
          category={menuItem.category}
          key={menuItem.category} />
      );
    }
    rows.push(
      <FoodItem
        food={menuItem}
        key={menuItem.name} />
    );
    lastCategory = menuItem.category;

  });

  return (
    <table style={{margin:'10px', border:'1px black solid'}} >
      <tbody>{rows}</tbody>
    </table>
  );
}

export default MenuTable;