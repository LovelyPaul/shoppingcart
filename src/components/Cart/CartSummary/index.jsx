import { formatPrice } from '../../../utils/cartUtils';
import './CartSummary.css';

const CartSummary = ({ totals }) => {
  const { selectedItemsTotal, shippingFee, finalTotal } = totals;

  return (
    <div className="cart-summary">
      <h2 className="cart-summary__title">결제 정보</h2>

      <div className="cart-summary__content">
        <div className="summary-row">
          <span className="summary-label">선택 상품 금액</span>
          <span className="summary-value">{formatPrice(selectedItemsTotal)}원</span>
        </div>

        <div className="summary-row">
          <span className="summary-label">
            배송비
            {selectedItemsTotal > 0 && selectedItemsTotal < 50000 && (
              <small className="shipping-note">(5만원 미만 시 3,000원)</small>
            )}
          </span>
          <span className="summary-value">{formatPrice(shippingFee)}원</span>
        </div>

        <div className="summary-divider"></div>

        <div className="summary-row summary-row--total">
          <span className="summary-label">총 결제 금액</span>
          <span className="summary-value summary-value--total">
            {formatPrice(finalTotal)}원
          </span>
        </div>
      </div>

      <button
        className="checkout-button"
        disabled={selectedItemsTotal === 0}
      >
        주문하기
      </button>

      {selectedItemsTotal === 0 && (
        <p className="no-selection-message">
          상품을 선택해주세요
        </p>
      )}
    </div>
  );
};

export default CartSummary;