import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import Icon from "../AppIcon";
import Button from "./Button";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [xyCoins, setXyCoins] = useState(2847);
  const [notifications, setNotifications] = useState(3);
  const location = useLocation();

  const navigationItems = [
    { name: "Home", path: "/", icon: "Home" },
    { name: "Shop", path: "/integrated-shop-experience", icon: "ShoppingBag" },
    { name: "Create", path: "/creator-studio-dashboard", icon: "Video" },
    { name: "Community", path: "/community-content-hub", icon: "Users" },
    { name: "XY Coins", path: "/xy-coin-ecosystem-center", icon: "Coins" },
  ];

  const moreItems = [
    { name: "Account", path: "/social-account-center", icon: "User" },
    { name: "Settings", path: "#", icon: "Settings" },
    { name: "Help", path: "#", icon: "HelpCircle" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setXyCoins((prev) => prev + Math.floor(Math.random() * 5));
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const isActivePath = (path) => location?.pathname === path;

  const handleEarningClick = () => {
    const element = document.querySelector(".xy-coin-display");
    if (element) {
      element?.classList?.add("earning-celebration");
      setTimeout(() => element?.classList?.remove("earning-celebration"), 600);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-b border-border">
      <div className="flex items-center justify-between h-16 px-4 lg:px-6">
        {/* Logo */}
        <Link
          to="/dynamic-social-homepage"
          className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
        >
          <div className="w-8 h-8 rounded-lg creator-gradient flex items-center justify-center">
            <Icon name="Zap" size={20} color="white" />
          </div>
          <span className="text-xl font-bold text-foreground">
            EconoSocial Hub
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-1">
          {navigationItems?.map((item) => (
            <Link
              key={item?.path}
              to={item?.path}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActivePath(item?.path)
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              <Icon name={item?.icon} size={16} />
              <span>{item?.name}</span>
            </Link>
          ))}

          {/* More Menu */}
          <div className="relative group">
            <button className="flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-200">
              <Icon name="MoreHorizontal" size={16} />
              <span>More</span>
            </button>

            <div className="absolute top-full right-0 mt-1 w-48 bg-popover border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <div className="py-1">
                {moreItems?.map((item) => (
                  <Link
                    key={item?.path}
                    to={item?.path}
                    className={`flex items-center space-x-2 px-3 py-2 text-sm hover:bg-muted transition-colors ${
                      isActivePath(item?.path)
                        ? "text-primary font-medium"
                        : "text-popover-foreground"
                    }`}
                  >
                    <Icon name={item?.icon} size={16} />
                    <span>{item?.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </nav>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          {/* XY Coins Display */}
          <button
            onClick={handleEarningClick}
            className="xy-coin-display hidden sm:flex items-center space-x-2 px-3 py-1.5 bg-accent/10 hover:bg-accent/20 rounded-full transition-all duration-200 group"
          >
            <Icon name="Coins" size={16} color="var(--color-accent)" />
            <span className="font-mono text-sm font-medium text-accent">
              {xyCoins?.toLocaleString()}
            </span>
            <div className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse"></div>
          </button>

          {/* Notifications */}
          <button className="relative p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-all duration-200">
            <Icon name="Bell" size={20} />
            {notifications > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-error text-error-foreground text-xs font-medium rounded-full flex items-center justify-center">
                {notifications}
              </span>
            )}
          </button>

          {/* Profile */}
          <Link
            to="/social-account-center"
            className="flex items-center space-x-2 p-1.5 hover:bg-muted rounded-lg transition-all duration-200"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
              <Icon name="User" size={16} color="white" />
            </div>
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-all duration-200"
          >
            <Icon name={isMenuOpen ? "X" : "Menu"} size={20} />
          </button>
        </div>
      </div>
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-card border-t border-border animate-slide-down">
          <div className="px-4 py-2 space-y-1">
            {/* XY Coins Mobile */}
            <button
              onClick={handleEarningClick}
              className="xy-coin-display w-full flex items-center justify-between p-3 bg-accent/10 rounded-lg mb-2"
            >
              <div className="flex items-center space-x-2">
                <Icon name="Coins" size={16} color="var(--color-accent)" />
                <span className="font-medium text-accent">XY Coins</span>
              </div>
              <span className="font-mono text-sm font-medium text-accent">
                {xyCoins?.toLocaleString()}
              </span>
            </button>

            {/* Navigation Items */}
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                onClick={() => setIsMenuOpen(false)}
                className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 ${
                  isActivePath(item?.path)
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground hover:bg-muted"
                }`}
              >
                <Icon name={item?.icon} size={20} />
                <span className="font-medium">{item?.name}</span>
              </Link>
            ))}

            {/* More Items */}
            <div className="pt-2 border-t border-border mt-2">
              {moreItems?.map((item) => (
                <Link
                  key={item?.path}
                  to={item?.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 ${
                    isActivePath(item?.path)
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  <Icon name={item?.icon} size={20} />
                  <span className="font-medium">{item?.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
