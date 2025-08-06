const MenuCategoryRow=({ category }) =>{
  return (
    <tr>
      <th colSpan="3" style={{ padding:'5px'}} >
        {category}
      </th>
    </tr>

  );
}
export default MenuCategoryRow;