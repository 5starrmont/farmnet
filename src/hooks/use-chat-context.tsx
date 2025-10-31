import { useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';

export interface ChatContext {
  userRole: 'farmer' | 'investor' | 'supplier' | 'buyer' | 'admin' | 'guest';
  currentPage: string;
  pageContext: string;
  userName?: string;
  webhookUrl: string;
}

export const useChatContext = (): ChatContext => {
  const location = useLocation();
  const [context, setContext] = useState<ChatContext>({
    userRole: 'guest',
    currentPage: 'home',
    pageContext: 'general',
    webhookUrl: import.meta.env.VITE_CHAT_WEBHOOK_URL || 'https://n8n.ndovu.guru/webhook/farmnet-chat'
  });

  useEffect(() => {
    const path = location.pathname;
    const searchParams = new URLSearchParams(location.search);
    
    // Detect user role from URL path
    let userRole: ChatContext['userRole'] = 'guest';
    let currentPage = 'home';
    let pageContext = 'general';

    if (path.startsWith('/farmer')) {
      userRole = 'farmer';
      currentPage = 'farmer-dashboard';
      
      if (path.includes('/dashboard')) {
        pageContext = 'farmer-dashboard-overview';
      } else if (path.includes('/profile')) {
        pageContext = 'farmer-profile-management';
      } else if (path.includes('/investments')) {
        pageContext = 'farmer-investment-management';
      } else if (path.includes('/expenses')) {
        pageContext = 'farmer-expense-tracking';
      }
    } else if (path.startsWith('/investor')) {
      userRole = 'investor';
      currentPage = 'investor-dashboard';
      
      if (path.includes('/dashboard')) {
        pageContext = 'investor-dashboard-overview';
      } else if (path.includes('/browse')) {
        pageContext = 'investor-opportunity-browsing';
      } else if (path.includes('/portfolio')) {
        pageContext = 'investor-portfolio-management';
      }
    } else if (path.startsWith('/supplier')) {
      userRole = 'supplier';
      currentPage = 'supplier-dashboard';
      
      if (path.includes('/dashboard')) {
        pageContext = 'supplier-dashboard-overview';
      } else if (path.includes('/products')) {
        pageContext = 'supplier-product-management';
      } else if (path.includes('/orders')) {
        pageContext = 'supplier-order-management';
      }
    } else if (path.startsWith('/buyer')) {
      userRole = 'buyer';
      currentPage = 'buyer-dashboard';
      
      if (path.includes('/dashboard')) {
        pageContext = 'buyer-dashboard-overview';
      } else if (path.includes('/marketplace')) {
        pageContext = 'buyer-marketplace-browsing';
      } else if (path.includes('/orders')) {
        pageContext = 'buyer-order-tracking';
      }
    } else if (path.startsWith('/admin')) {
      userRole = 'admin';
      currentPage = 'admin-dashboard';
      
      if (path.includes('/dashboard')) {
        pageContext = 'admin-dashboard-overview';
      } else if (path.includes('/farmers')) {
        pageContext = 'admin-farmer-management';
      } else if (path.includes('/transactions')) {
        pageContext = 'admin-transaction-monitoring';
      }
    } else if (path === '/auth') {
      currentPage = 'authentication';
      pageContext = 'user-authentication';
      
      // Check for role in search params
      const roleParam = searchParams.get('role');
      if (roleParam && ['farmer', 'investor', 'supplier', 'buyer'].includes(roleParam)) {
        pageContext = `authentication-${roleParam}`;
      }
    } else if (path === '/') {
      currentPage = 'landing';
      pageContext = 'platform-introduction';
    }

    // Get user name from localStorage or context (would be set during login)
    const userName = localStorage.getItem('userName') || undefined;

    setContext({
      userRole,
      currentPage,
      pageContext,
      userName,
      webhookUrl: import.meta.env.VITE_CHAT_WEBHOOK_URL || 'https://n8n.ndovu.guru/webhook/farmnet-chat'
    });
  }, [location]);

  return context;
};

// Utility function to get context-aware welcome message
export const getContextualWelcomeMessage = (context: ChatContext): string => {
  const { userRole, pageContext } = context;

  const roleMessages = {
    farmer: {
      'farmer-dashboard-overview': "I see you're on your farmer dashboard! I can help you understand your metrics, create investment opportunities, or provide farming guidance.",
      'farmer-profile-management': "Working on your farmer profile? I can help you optimize it to attract more investors and buyers.",
      'farmer-investment-management': "Looking at investment opportunities? I can help you create compelling proposals or manage existing investments.",
      'farmer-expense-tracking': "Managing farm expenses? I can help you track costs effectively and improve profitability.",
      default: "Welcome to FarmNet! As a farmer, I can help you with investment opportunities, expense tracking, agricultural guidance, and platform features."
    },
    investor: {
      'investor-dashboard-overview': "I see you're reviewing your investment portfolio! I can help you analyze performance, assess risks, or find new opportunities.",
      'investor-opportunity-browsing': "Browsing investment opportunities? I can help you evaluate projects and make informed decisions.",
      'investor-portfolio-management': "Managing your portfolio? I can help you track returns, diversify investments, and optimize performance.",
      default: "Welcome to FarmNet! As an investor, I can help you evaluate opportunities, manage your portfolio, and understand agricultural investments."
    },
    supplier: {
      'supplier-dashboard-overview': "I see you're on your supplier dashboard! I can help you understand sales metrics, manage inventory, or connect with farmers.",
      'supplier-product-management': "Managing your product listings? I can help you optimize them to attract more farmer customers.",
      'supplier-order-management': "Tracking orders? I can help you manage fulfillment and improve customer relationships.",
      default: "Welcome to FarmNet! As a supplier, I can help you manage products, track orders, and connect with farmers."
    },
    buyer: {
      'buyer-dashboard-overview': "I see you're on your buyer dashboard! I can help you track orders, find fresh produce, or understand quality metrics.",
      'buyer-marketplace-browsing': "Browsing the marketplace? I can help you find the best produce, evaluate quality, and connect with farmers.",
      'buyer-order-tracking': "Tracking your orders? I can help you understand delivery schedules and quality expectations.",
      default: "Welcome to FarmNet! As a buyer, I can help you find fresh produce, track orders, and build farmer relationships."
    },
    admin: {
      'admin-dashboard-overview': "I see you're on the admin dashboard! I can help you understand platform metrics and manage operations.",
      'admin-farmer-management': "Managing farmers? I can help you with verification processes and support strategies.",
      'admin-transaction-monitoring': "Monitoring transactions? I can help you understand patterns and identify issues.",
      default: "Welcome to FarmNet Admin! I can help you manage the platform, understand metrics, and support users."
    },
    guest: {
      'platform-introduction': "Welcome to FarmNet! I can help you understand our platform, guide you through registration, or answer questions about our services.",
      'user-authentication': "Need help with registration or login? I can guide you through the process and help you choose the right role.",
      default: "Welcome to FarmNet! I can help you understand our platform and guide you through getting started."
    }
  };

  const roleSpecificMessages = roleMessages[userRole];
  return roleSpecificMessages[pageContext as keyof typeof roleSpecificMessages] || roleSpecificMessages.default;
};

// Utility function to enhance message context for the bot
export const enhanceMessageContext = (message: string, context: ChatContext) => {
  return {
    userMessage: message,
    context: {
      userRole: context.userRole,
      currentPage: context.currentPage,
      pageContext: context.pageContext,
      userName: context.userName,
      timestamp: new Date().toISOString(),
      sessionId: `session_${context.userRole}_${Date.now()}`,
      
      // Additional context based on role
      roleSpecificContext: {
        ...(context.userRole === 'farmer' && {
          farmingContext: "User is a farmer who may need help with investment opportunities, expense tracking, agricultural practices, or platform navigation."
        }),
        ...(context.userRole === 'investor' && {
          investmentContext: "User is an investor who may need help with portfolio management, opportunity evaluation, risk assessment, or return tracking."
        }),
        ...(context.userRole === 'supplier' && {
          supplierContext: "User is a supplier who may need help with product management, inventory tracking, order fulfillment, or farmer connections."
        }),
        ...(context.userRole === 'buyer' && {
          buyerContext: "User is a buyer who may need help with product discovery, quality assessment, order tracking, or farmer relationships."
        }),
        ...(context.userRole === 'admin' && {
          adminContext: "User is an admin who may need help with platform management, user support, analytics interpretation, or operational tasks."
        })
      }
    }
  };
};