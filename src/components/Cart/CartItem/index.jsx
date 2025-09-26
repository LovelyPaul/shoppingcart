import { formatPrice } from '../../../utils/cartUtils';
import './CartItem.css';

const CartItem = ({
  item,
  onToggleSelection,
  onUpdateQuantity
}) => {
  const handleQuantityChange = (change) => {
    onUpdateQuantity(item.id, change);
  };

  const handleSelectionToggle = () => {
    onToggleSelection(item.id);
  };

  return (
    <div className="cart-item">
      <div className="cart-item__checkbox">
        <input
          type="checkbox"
          id={`item-${item.id}`}
          checked={item.isSelected}
          onChange={handleSelectionToggle}
        />
        <label htmlFor={`item-${item.id}`}></label>
      </div>

      <div className="cart-item__image">
        <img src={item.image} alt={item.name} />
      </div>

      <div className="cart-item__info">
        <h3 className="cart-item__name">{item.name}</h3>
        <div className="cart-item__price">
          {formatPrice(item.price)}원
        </div>
      </div>

      <div className="cart-item__quantity">
        <button
          className="quantity-button quantity-button--decrease"
          onClick={() => handleQuantityChange(-1)}
          disabled={item.quantity <= 1}
        >
          -
        </button>
        <span className="quantity-display">{item.quantity}</span>
        <button
          className="quantity-button quantity-button--increase"
          onClick={() => handleQuantityChange(1)}
        >
          +
        </button>
      </div>

      <div className="cart-item__total">
        <span className="total-price">
          {formatPrice(item.price * item.quantity)}원
        </span>
      </div>
    </div>
  );
};

export default CartItem;