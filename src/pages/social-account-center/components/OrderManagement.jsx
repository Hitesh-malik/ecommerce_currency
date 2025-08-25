import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const OrderManagement = ({ orders }) => {
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const statusOptions = [
    { value: 'all', label: 'All Orders', count: orders?.length },
    { value: 'pending', label: 'Pending', count: orders?.filter(o => o?.status === 'pending')?.length },
    { value: 'shipped', label: 'Shipped', count: orders?.filter(o => o?.status === 'shipped')?.length },
    { value: 'delivered', label: 'Delivered', count: orders?.filter(o => o?.status === 'delivered')?.length },
    { value: 'cancelled', label: 'Cancelled', count: orders?.filter(o => o?.status === 'cancelled')?.length }
  ];

  const filteredOrders = statusFilter === 'all' 
    ? orders 
    : orders?.filter(order => order?.status === statusFilter);

  const getStatusColor = (status) => {
    const colorMap = {
      pending: 'var(--color-warning)',
      shipped: 'var(--color-primary)',
      delivered: 'var(--color-success)',
      cancelled: 'var(--color-error)'
    };
    return colorMap?.[status] || 'var(--color-muted-foreground)';
  };

  const getStatusIcon = (status) => {
    const iconMap = {
      pending: 'Clock',
      shipped: 'Truck',
      delivered: 'CheckCircle',
      cancelled: 'XCircle'
    };
    return iconMap?.[status] || 'Package';
  };

  const handleTrackOrder = (orderId) => {
    console.log('Track order:', orderId);
  };

  const handleReorder = (orderId) => {
    console.log('Reorder:', orderId);
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h2 className="text-xl font-semibold text-foreground">Order History</h2>
        <button className="flex items-center gap-2 px-3 py-1.5 text-sm text-primary hover:bg-primary/10 rounded-lg transition-colors">
          <Icon name="Download" size={16} />
          <span>Export Orders</span>
        </button>
      </div>
      {/* Status Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {statusOptions?.map((option) => (
          <button
            key={option?.value}
            onClick={() => setStatusFilter(option?.value)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
              statusFilter === option?.value
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted'
            }`}
          >
            <span>{option?.label}</span>
            {option?.count > 0 && (
              <span className="bg-muted text-muted-foreground px-2 py-0.5 rounded-full text-xs">
                {option?.count}
              </span>
            )}
          </button>
        ))}
      </div>
      {/* Orders List */}
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {filteredOrders?.map((order) => (
          <div key={order?.id} className="border border-border rounded-lg p-4 hover:shadow-sm transition-shadow">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              {/* Order Info */}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-semibold text-foreground">Order #{order?.id}</h3>
                  <div className="flex items-center gap-1">
                    <Icon 
                      name={getStatusIcon(order?.status)} 
                      size={14} 
                      color={getStatusColor(order?.status)} 
                    />
                    <span 
                      className="text-sm font-medium capitalize"
                      style={{ color: getStatusColor(order?.status) }}
                    >
                      {order?.status}
                    </span>
                  </div>
                </div>
                
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-3">
                  <span>Placed on {order?.date}</span>
                  <span>${order?.total}</span>
                  <span>{order?.items?.length} items</span>
                  {order?.xyCoinsEarned > 0 && (
                    <span className="flex items-center gap-1 text-accent">
                      <Icon name="Coins" size={12} />
                      +{order?.xyCoinsEarned} XY Coins
                    </span>
                  )}
                </div>

                {/* Order Items Preview */}
                <div className="flex items-center gap-2 mb-3">
                  {order?.items?.slice(0, 3)?.map((item, index) => (
                    <Image
                      key={index}
                      src={item?.image}
                      alt={item?.name}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                  ))}
                  {order?.items?.length > 3 && (
                    <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center text-xs text-muted-foreground">
                      +{order?.items?.length - 3}
                    </div>
                  )}
                </div>

                {/* Creator Content Link */}
                {order?.relatedContent && (
                  <div className="flex items-center gap-2 p-2 bg-muted/50 rounded-lg">
                    <Icon name="Video" size={14} color="var(--color-secondary)" />
                    <span className="text-sm text-muted-foreground">
                      Inspired by: <span className="text-foreground font-medium">{order?.relatedContent?.title}</span>
                    </span>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-2">
                {order?.status === 'shipped' && (
                  <button
                    onClick={() => handleTrackOrder(order?.id)}
                    className="flex items-center gap-2 px-3 py-1.5 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-sm"
                  >
                    <Icon name="MapPin" size={14} />
                    <span>Track</span>
                  </button>
                )}
                
                {order?.status === 'delivered' && (
                  <>
                    <button
                      onClick={() => handleReorder(order?.id)}
                      className="flex items-center gap-2 px-3 py-1.5 border border-border rounded-lg hover:bg-muted transition-colors text-sm"
                    >
                      <Icon name="RotateCcw" size={14} />
                      <span>Reorder</span>
                    </button>
                    <button className="flex items-center gap-2 px-3 py-1.5 border border-border rounded-lg hover:bg-muted transition-colors text-sm">
                      <Icon name="Star" size={14} />
                      <span>Review</span>
                    </button>
                  </>
                )}
                
                <button
                  onClick={() => setSelectedOrder(selectedOrder === order?.id ? null : order?.id)}
                  className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
                >
                  <Icon name={selectedOrder === order?.id ? "ChevronUp" : "ChevronDown"} size={16} />
                </button>
              </div>
            </div>

            {/* Expanded Order Details */}
            {selectedOrder === order?.id && (
              <div className="mt-4 pt-4 border-t border-border">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium text-foreground mb-2">Items</h4>
                    <div className="space-y-2">
                      {order?.items?.map((item, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <Image
                            src={item?.image}
                            alt={item?.name}
                            className="w-8 h-8 rounded object-cover"
                          />
                          <div className="flex-1">
                            <p className="text-sm font-medium text-foreground">{item?.name}</p>
                            <p className="text-xs text-muted-foreground">Qty: {item?.quantity}</p>
                          </div>
                          <span className="text-sm font-medium text-foreground">${item?.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-foreground mb-2">Delivery</h4>
                    <div className="text-sm text-muted-foreground space-y-1">
                      <p>{order?.shippingAddress?.name}</p>
                      <p>{order?.shippingAddress?.street}</p>
                      <p>{order?.shippingAddress?.city}, {order?.shippingAddress?.state} {order?.shippingAddress?.zip}</p>
                      {order?.trackingNumber && (
                        <p className="mt-2">
                          <span className="font-medium">Tracking:</span> {order?.trackingNumber}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      {filteredOrders?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="Package" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
          <p className="text-muted-foreground mb-2">No orders found</p>
          <p className="text-sm text-muted-foreground">Start shopping to see your orders here!</p>
        </div>
      )}
    </div>
  );
};

export default OrderManagement;