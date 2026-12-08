const Header = (props) => {
  return (
    <div className="product-grid">
      {props.data.map((item) => {
        return (
          <div className="product-card" key={item.sno}>
            {item.image && <img src={item.image} alt={item.name} />}
            <h3>{item.name}</h3>
            <p>{item.price}</p>
          </div>
        )
      })}
    </div>
  )
}

export default Header
