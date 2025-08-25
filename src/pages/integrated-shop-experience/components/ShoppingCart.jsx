import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ShoppingCart = ({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, onCheckout }) => {
  const [referralCode, setReferralCode] = useState('');
  const [xyCoinsToUse, setXyCoinsToUse] = useState(0);
  const [showReferralWidget, setShowReferralWidget] = useState(true);

  const availableXyCoins = 2847;
  const subtotal = cartItems?.reduce((sum, item) => sum + (item?.price * item?.quantity), 0);
  const xyCoinsDiscount = Math.min(xyCoinsToUse * 0.01, subtotal); // 1 XY Coin = $0.01
  const referralDiscount = referralCode ? subtotal * 0.05 : 0; // 5% referral discount
  const total = subtotal - xyCoinsDiscount - referralDiscount;

  const potentialReferralEarnings = Math.floor(subtotal * 0.1); // 10% of purchase as XY Coins

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity < 1) {
      onRemoveItem(itemId);
    } else {
      onUpdateQuantity(itemId, newQuantity);
    }
  };

  const handleXyCoinsChange = (value) => {
    const coins = Math.min(Math.max(0, parseInt(value) || 0), availableXyCoins);
    setXyCoinsToUse(coins);
  };

  const useMaxXyCoins = () => {
    const maxUsable = Math.min(availableXyCoins, Math.floor(subtotal * 100)); // Max 100% of subtotal
    setXyCoinsToUse(maxUsable);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-card rounded-xl border border-border w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-foreground flex items-center space-x-2">
            <Icon name="ShoppingCart" size={24} />
            <span>Shopping Cart ({cartItems?.length})</span>
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <Icon name="X" size={20} />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {cartItems?.length === 0 ? (
            <div className="text-center py-12">
              <Icon name="ShoppingCart" size={48} className="text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Your cart is empty</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems?.map((item) => (
                <div key={item?.id} className="flex items-center space-x-4 p-4 bg-muted/50 rounded-lg">
                  <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src={item?.image}
                      alt={item?.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-foreground truncate">{item?.name}</h3>
                    <p className="text-sm text-muted-foreground">${item?.price}</p>
                    {item?.earnPotential && (
                      <div className="flex items-center space-x-1 mt-1">
                        <Icon name="Coins" size={12} className="text-accent" />
                        <span className="text-xs text-accent">Earn {item?.earnPotential} XY</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleQuantityChange(item?.id, item?.quantity - 1)}
                      className="w-8 h-8 bg-background border border-border rounded-lg flex items-center justify-center hover:bg-muted transition-colors"
                    >
                      <Icon name="Minus" size={14} />
                    </button>
                    <span className="w-8 text-center font-medium">{item?.quantity}</span>
                    <button
                      onClick={() => handleQuantityChange(item?.id, item?.quantity + 1)}
                      className="w-8 h-8 bg-background border border-border rounded-lg flex items-center justify-center hover:bg-muted transition-colors"
                    >
                      <Icon name="Plus" size={14} />
                    </button>
                  </div>

                  <div className="text-right">
                    <p className="font-medium text-foreground">${(item?.price * item?.quantity)?.toFixed(2)}</p>
                    <button
                      onClick={() => onRemoveItem(item?.id)}
                      className="text-error hover:text-error/80 text-sm transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Refer & Earn Widget */}
          {cartItems?.length > 0 && showReferralWidget && (
            <div className="mt-6 p-4 bg-gradient-to-r from-accent/10 to-secondary/10 rounded-lg border border-accent/20">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <Icon name="Gift" size={20} className="text-accent" />
                  <span className="font-medium text-foreground">Refer & Earn</span>
                </div>
                <button
                  onClick={() => setShowReferralWidget(false)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <Icon name="X" size={16} />
                </button>
              </div>
              <p className="text-sm text-muted-foreground mb-3">
                Share this purchase with friends and earn <span className="font-medium text-accent">{potentialReferralEarnings} XY Coins</span> when they make their first purchase!
              </p>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" iconName="Share2" iconPosition="left">
                  Share Cart
                </Button>
                <Button variant="outline" size="sm" iconName="Copy" iconPosition="left">
                  Copy Link
                </Button>
              </div>
            </div>
          )}

          {/* XY Coins Redemption */}
          {cartItems?.length > 0 && (
            <div className="mt-6 p-4 bg-accent/10 rounded-lg border border-accent/20">
              <div className="flex items-center space-x-2 mb-3">
                <Icon name="Coins" size={20} className="text-accent" />
                <span className="font-medium text-accent">Use XY Coins</span>
                <span className="text-sm text-muted-foreground">
                  (Available: {availableXyCoins?.toLocaleString()})
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Input
                  type="number"
                  placeholder="Enter XY Coins"
                  value={xyCoinsToUse || ''}
                  onChange={(e) => handleXyCoinsChange(e?.target?.value)}
                  className="flex-1"
                  min="0"
                  max={availableXyCoins}
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={useMaxXyCoins}
                >
                  Use Max
                </Button>
              </div>
              {xyCoinsToUse > 0 && (
                <p className="text-sm text-accent mt-2">
                  Discount: -${xyCoinsDiscount?.toFixed(2)}
                </p>
              )}
            </div>
          )}

          {/* Referral Code */}
          {cartItems?.length > 0 && (
            <div className="mt-4">
              <Input
                label="Referral Code"
                placeholder="Enter referral code for 5% discount"
                value={referralCode}
                onChange={(e) => setReferralCode(e?.target?.value)}
              />
              {referralDiscount > 0 && (
                <p className="text-sm text-success mt-1">
                  Referral discount: -${referralDiscount?.toFixed(2)}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems?.length > 0 && (
          <div className="border-t border-border p-6">
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal:</span>
                <span className="text-foreground">${subtotal?.toFixed(2)}</span>
              </div>
              {xyCoinsDiscount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-accent">XY Coins Discount:</span>
                  <span className="text-accent">-${xyCoinsDiscount?.toFixed(2)}</span>
                </div>
              )}
              {referralDiscount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-success">Referral Discount:</span>
                  <span className="text-success">-${referralDiscount?.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-lg font-semibold pt-2 border-t border-border">
                <span className="text-foreground">Total:</span>
                <span className="text-foreground">${total?.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex space-x-3">
              <Button
                variant="outline"
                onClick={onClose}
                className="flex-1"
              >
                Continue Shopping
              </Button>
              <Button
                variant="default"
                onClick={() => onCheckout(total, xyCoinsToUse, referralCode)}
                className="flex-1"
                iconName="CreditCard"
                iconPosition="left"
              >
                Checkout
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShoppingCart;