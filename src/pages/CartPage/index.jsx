import useCartData from '../../hooks/useCartData';
import CartItem from '../../components/Cart/CartItem';
import CartSummary from '../../components/Cart/CartSummary';
import './CartPage.css';

const CartPage = () => {
  const {
    cartItems,
    updateItemQuantity,
    toggleItemSelection,
    toggleAllItemsSelection,
    calculateTotalAmounts,
    isAllSelected,
    hasSelectedItems
  } = useCartData();

  const totals = calculateTotalAmounts();

  const handleSelectAllChange = (e) => {
    toggleAllItemsSelection(e.target.checked);
  };

  return (
    <div className="cart-page">
      <div className="cart-container">
        <header className="cart-header">
          <h1 className="cart-title">장바구니</h1>
        </header>

        <div className="cart-content">
          <div className="cart-items-section">
            <div className="cart-controls">
              <div className="select-all-container">
                <input
                  type="checkbox"
                  id="select-all"
                  checked={isAllSelected}
                  onChange={handleSelectAllChange}
                />
                <label htmlFor="select-all">전체 선택</label>
              </div>
              <div className="cart-info">
                총 {cartItems.length}개 상품
              </div>
            </div>

            <div className="cart-items-list">
              {cartItems.length > 0 ? (
                cartItems.map((item) => (
                  <CartItem
                    key={item.id}
                    item={item}
                    onToggleSelection={toggleItemSelection}
                    onUpdateQuantity={updateItemQuantity}
                  />
                ))
              ) : (
                <div className="empty-cart">
                  <p>장바구니에 상품이 없습니다.</p>
                </div>
              )}
            </div>
          </div>

          <div className="cart-summary-section">
            <CartSummary totals={totals} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;