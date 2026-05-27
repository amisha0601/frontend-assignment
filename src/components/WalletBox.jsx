import { FiCreditCard } from "react-icons/fi";

function WalletBox() {
  return (
    <div className="wallet-box">
      <div className="wallet-left">
        <FiCreditCard className="wallet-icon" />

        <div className="wallet-text">
          <h5>Wallet Balance</h5>

          <p>₹500.00 available</p>
        </div>
      </div>

      <button className="apply-btn">Apply</button>
    </div>
  );
}

export default WalletBox;
