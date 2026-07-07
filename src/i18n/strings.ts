// Typed EN/VI dictionaries for OAK. One `Strings` shape, two
// complete implementations — this makes a missing translation a compile
// error rather than a runtime fallback, per docs/design-language.md
// §"Language toggle (EN / VI)".
//
// Keys are grouped by screen/surface (not alphabetically) so the dictionary
// reads like a map of the app and stays easy to diff against design-language.md.

export interface Strings {
  common: {
    seeAll: string;
    backToDiscover: string;
    creatorNotFound: string;
    linkCopied: string;
    min: string; // minutes suffix, e.g. "60 min"
    followers: string; // "2.3K followers"
    close: string; // generic aria-label for sheet/modal close buttons
    verified: string; // aria-label for the verified checkmark badge
  };

  nav: {
    client: {
      discover: string;
      bookings: string;
      messages: string;
      saved: string;
      profile: string;
    };
    creator: {
      home: string;
      bookings: string;
      clients: string;
      sales: string;
      menu: string;
    };
  };

  langToggle: {
    en: string;
    vi: string;
    label: string; // aria-label for the group
  };

  discover: {
    searchPlaceholder: string;
    notifications: string; // aria-label
    menu: string; // aria-label
    filters: {
      all: string;
      threeDArt: string;
      gel: string;
      french: string;
      chrome: string;
      bridal: string;
      pressOns: string;
    };
    featuredCreators: string;
    topNailCreators: string;
    noFeaturedMatch: string;
    noCreatorsMatch: string;
    saveCreator: string; // aria-label "Save creator"
    unsaveCreator: string; // aria-label "Remove from saved"
    viewProfile: (name: string) => string; // aria-label "View X's profile"
  };

  profile: {
    portfolio: string;
    services: string;
    creatorAssets: string;
    fromPrice: (price: string, min: string) => string; // "from $120 · 60 min"
    bookNow: string;
    back: string;
    share: string;
    save: string;
    unsave: string;
  };

  booking: {
    sheetTitle: string;
    stepLabels: {
      service: string;
      studio: string;
      payment: string;
      confirm: string;
    };
    chooseService: string;
    chooseStudio: string;
    when: string;
    dates: string;
    flexible: string;
    flexibleHint: string;
    monthTitle: (monthIndex: number, year: number) => string; // "July 2026"
    weekdayHeader: string[]; // 7 short labels, Sunday-first
    timeChips: {
      morning: string;
      afternoon: string;
      evening: string;
    };
    continue_: string;
    reset: string;
    done: string;
    back: string;
    selectStudio: string;
    serviceSummary: string;
    transparentPayment: string;
    servicePrice: string;
    platformFee: string;
    total: string;
    paymentMethod: string;
    confirmAndPay: string;
    securePayments: string;
    studioLabel: string;
    booked: string;
    confirmShortly: (name: string) => string;
  };

  dashboard: {
    backToDiscover: string;
    welcomeBack: string;
    studioBadge: string; // small gold letterspaced "STUDIO" badge near the greeting
    exitStudio: string; // aria-label for the header's circular exit-to-client icon button
    tabs: {
      overview: string;
      analytics: string;
      payouts: string;
      tools: string;
    };
    stats: {
      totalEarnings: string;
      followers: string;
      designSales: string;
      teachingRevenue: string;
    };
    vsPrevSuffix: string; // "vs Apr" — the month token is appended by callers
    earningsOverview: string;
    earningsChartLabel: string; // aria-label for the chart's <svg role="img">
    recentActivity: string;
    comingSoon: {
      analytics: { title: string; description: string };
      payouts: { title: string; description: string };
      tools: { title: string; description: string };
      bookings: { title: string; description: string };
      clients: { title: string; description: string };
      sales: { title: string; description: string };
    };
  };

  studioMenu: {
    title: string; // screen heading, e.g. "Menu"
    profileSubtitle: string; // small label under the creator name, e.g. "Creator"
    rows: {
      editProfile: string;
      services: string;
      availability: string;
      payoutSettings: string;
      notifications: string;
      helpCenter: string;
    };
    crossoverTitle: string; // "OAK Client" style heading on the light crossover card
    crossoverBody: string; // "See the app the way your clients do."
    switchToClient: string; // button label "Switch to client view"
  };

  account: {
    title: string; // serif screen title "Profile"
    guestName: string; // "Tyler"
    guestSubtitle: string; // "Guest"
    rows: {
      settings: string;
      paymentMethods: string;
      help: string;
    };
    studioBadge: string; // small gold letterspaced "STUDIO" badge on the crossover card
    studioCardTitle: string; // "OAK Studio"
    studioCardBody: string; // "Manage your services, earnings, and clients."
    switchToStudio: string; // button label "Switch to OAK Studio"
  };

  comingSoon: {
    subtitle: string; // "This surface is coming soon."
    labels: {
      bookings: string;
      messages: string;
      saved: string;
      notFound: string;
    };
  };
}

const MONTHS_EN = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export const en: Strings = {
  common: {
    seeAll: "See all",
    backToDiscover: "Back to Discover",
    creatorNotFound: "Creator not found",
    linkCopied: "Link copied",
    min: "min",
    followers: "followers",
    close: "Close",
    verified: "Verified",
  },

  nav: {
    client: {
      discover: "Discover",
      bookings: "Bookings",
      messages: "Messages",
      saved: "Saved",
      profile: "Profile",
    },
    creator: {
      home: "Home",
      bookings: "Bookings",
      clients: "Clients",
      sales: "Sales",
      menu: "Menu",
    },
  },

  langToggle: {
    en: "EN",
    vi: "VI",
    label: "Language",
  },

  discover: {
    searchPlaceholder: "Search nail creators, styles, or studios",
    notifications: "Notifications",
    menu: "Menu",
    filters: {
      all: "All",
      threeDArt: "3D Art",
      gel: "Gel",
      french: "French",
      chrome: "Chrome",
      bridal: "Bridal",
      pressOns: "Press-ons",
    },
    featuredCreators: "Featured Creators",
    topNailCreators: "Top Nail Creators",
    noFeaturedMatch: "No featured creators match this filter.",
    noCreatorsMatch: "No creators match this filter.",
    saveCreator: "Save creator",
    unsaveCreator: "Remove from saved",
    viewProfile: (name) => `View ${name}'s profile`,
  },

  profile: {
    portfolio: "Portfolio",
    services: "Services",
    creatorAssets: "Creator Assets",
    fromPrice: (price, min) => `from ${price} · ${min}`,
    bookNow: "Book now",
    back: "Back",
    share: "Share",
    save: "Save",
    unsave: "Unsave",
  },

  booking: {
    sheetTitle: "Book Your Appointment",
    stepLabels: {
      service: "Service",
      studio: "Studio",
      payment: "Payment",
      confirm: "Confirm",
    },
    chooseService: "Choose a service",
    chooseStudio: "Choose a studio",
    when: "When?",
    dates: "Dates",
    flexible: "Flexible",
    flexibleHint: "Flexible dates — we'll match you within a few days of availability.",
    monthTitle: (monthIndex, year) => `${MONTHS_EN[monthIndex]} ${year}`,
    weekdayHeader: ["S", "M", "T", "W", "T", "F", "S"],
    timeChips: {
      morning: "Morning",
      afternoon: "Afternoon",
      evening: "Evening",
    },
    continue_: "Continue",
    reset: "Reset",
    done: "Done",
    back: "Back",
    selectStudio: "Select a Studio",
    serviceSummary: "Service Summary",
    transparentPayment: "Transparent Payment",
    servicePrice: "Service Price",
    platformFee: "Platform Fee",
    total: "Total",
    paymentMethod: "Payment Method",
    confirmAndPay: "CONFIRM & PAY",
    securePayments: "Secure payments. Fair by design.",
    studioLabel: "Studio",
    booked: "Booked!",
    confirmShortly: (name) => `${name} will confirm shortly. You'll get a message when your appointment is accepted.`,
  },

  dashboard: {
    backToDiscover: "Back to Discover",
    welcomeBack: "Welcome back,",
    studioBadge: "STUDIO",
    exitStudio: "Exit to client view",
    tabs: {
      overview: "Overview",
      analytics: "Analytics",
      payouts: "Payouts",
      tools: "Tools",
    },
    stats: {
      totalEarnings: "Total Earnings",
      followers: "Followers",
      designSales: "Design Sales",
      teachingRevenue: "Teaching Revenue",
    },
    vsPrevSuffix: "vs Apr",
    earningsOverview: "Earnings Overview",
    earningsChartLabel: "Earnings over the selected date range",
    recentActivity: "Recent Activity",
    comingSoon: {
      analytics: {
        title: "Analytics is brewing",
        description: "Deeper trends on followers, reach, and repeat clients are coming soon.",
      },
      payouts: {
        title: "Payouts, streamlined",
        description: "Track transfers and statements here once payouts go live.",
      },
      tools: {
        title: "Your creator toolkit",
        description: "Scheduling, promos, and studio tools will land in this tab.",
      },
      bookings: {
        title: "Bookings, all in one place",
        description: "Upcoming and past appointments will land here once scheduling goes live.",
      },
      clients: {
        title: "Your client list",
        description: "Client profiles, history, and notes are coming soon.",
      },
      sales: {
        title: "Sales at a glance",
        description: "A breakdown of design sales, courses, and products is on its way.",
      },
    },
  },

  studioMenu: {
    title: "Menu",
    profileSubtitle: "Creator",
    rows: {
      editProfile: "Edit profile",
      services: "Services & pricing",
      availability: "Availability",
      payoutSettings: "Payout settings",
      notifications: "Notifications",
      helpCenter: "Help center",
    },
    crossoverTitle: "OAK Client",
    crossoverBody: "See the app the way your clients do.",
    switchToClient: "Switch to client view",
  },

  account: {
    title: "Profile",
    guestName: "Tyler",
    guestSubtitle: "Guest",
    rows: {
      settings: "Settings",
      paymentMethods: "Payment methods",
      help: "Help",
    },
    studioBadge: "STUDIO",
    studioCardTitle: "OAK Studio",
    studioCardBody: "Manage your services, earnings, and clients.",
    switchToStudio: "Switch to OAK Studio",
  },

  comingSoon: {
    subtitle: "This surface is coming soon.",
    labels: {
      bookings: "Bookings",
      messages: "Messages",
      saved: "Saved",
      notFound: "Not Found",
    },
  },
};

const MONTHS_VI = [
  "Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6",
  "Tháng 7", "Tháng 8", "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12",
];

export const vi: Strings = {
  common: {
    seeAll: "Xem tất cả",
    backToDiscover: "Về trang Khám phá",
    creatorNotFound: "Không tìm thấy nghệ sĩ",
    linkCopied: "Đã sao chép liên kết",
    min: "phút",
    followers: "người theo dõi",
    close: "Đóng",
    verified: "Đã xác minh",
  },

  nav: {
    client: {
      discover: "Khám phá",
      bookings: "Lịch hẹn",
      messages: "Tin nhắn",
      saved: "Đã lưu",
      profile: "Hồ sơ",
    },
    creator: {
      home: "Trang chủ",
      bookings: "Lịch hẹn",
      clients: "Khách hàng",
      sales: "Doanh thu",
      menu: "Menu",
    },
  },

  langToggle: {
    en: "EN",
    vi: "VI",
    label: "Ngôn ngữ",
  },

  discover: {
    searchPlaceholder: "Tìm nghệ sĩ nail, phong cách hoặc studio",
    notifications: "Thông báo",
    menu: "Menu",
    filters: {
      all: "Tất cả",
      threeDArt: "Nghệ thuật 3D",
      gel: "Gel",
      french: "French",
      chrome: "Chrome",
      bridal: "Cô dâu",
      pressOns: "Móng úp sẵn",
    },
    featuredCreators: "Nghệ sĩ nổi bật",
    topNailCreators: "Nghệ sĩ nail hàng đầu",
    noFeaturedMatch: "Không có nghệ sĩ nổi bật nào phù hợp với bộ lọc này.",
    noCreatorsMatch: "Không có nghệ sĩ nào phù hợp với bộ lọc này.",
    saveCreator: "Lưu nghệ sĩ",
    unsaveCreator: "Bỏ khỏi mục đã lưu",
    viewProfile: (name) => `Xem hồ sơ của ${name}`,
  },

  profile: {
    portfolio: "Bộ sưu tập",
    services: "Dịch vụ",
    creatorAssets: "Sản phẩm của nghệ sĩ",
    fromPrice: (price, min) => `từ ${price} · ${min}`,
    bookNow: "Đặt lịch ngay",
    back: "Quay lại",
    share: "Chia sẻ",
    save: "Lưu",
    unsave: "Bỏ lưu",
  },

  booking: {
    sheetTitle: "Đặt lịch hẹn của bạn",
    stepLabels: {
      service: "Dịch vụ",
      studio: "Studio",
      payment: "Thanh toán",
      confirm: "Xác nhận",
    },
    chooseService: "Chọn dịch vụ",
    chooseStudio: "Chọn studio",
    when: "Khi nào?",
    dates: "Ngày cụ thể",
    flexible: "Linh hoạt",
    flexibleHint: "Ngày linh hoạt — chúng tôi sẽ sắp xếp cho bạn trong vài ngày tới khi có lịch trống.",
    monthTitle: (monthIndex, year) => `${MONTHS_VI[monthIndex]}, ${year}`,
    weekdayHeader: ["CN", "T2", "T3", "T4", "T5", "T6", "T7"],
    timeChips: {
      morning: "Sáng",
      afternoon: "Chiều",
      evening: "Tối",
    },
    continue_: "Tiếp tục",
    reset: "Đặt lại",
    done: "Xong",
    back: "Quay lại",
    selectStudio: "Chọn một Studio",
    serviceSummary: "Tóm tắt dịch vụ",
    transparentPayment: "Thanh toán minh bạch",
    servicePrice: "Giá dịch vụ",
    platformFee: "Phí nền tảng",
    total: "Tổng cộng",
    paymentMethod: "Phương thức thanh toán",
    confirmAndPay: "XÁC NHẬN & THANH TOÁN",
    securePayments: "Thanh toán an toàn. Công bằng theo thiết kế.",
    studioLabel: "Studio",
    booked: "Đã đặt lịch!",
    confirmShortly: (name) => `${name} sẽ sớm xác nhận. Bạn sẽ nhận được tin nhắn khi lịch hẹn được chấp nhận.`,
  },

  dashboard: {
    backToDiscover: "Về trang Khám phá",
    welcomeBack: "Chào mừng trở lại,",
    studioBadge: "STUDIO",
    exitStudio: "Thoát sang chế độ khách hàng",
    tabs: {
      overview: "Tổng quan",
      analytics: "Phân tích",
      payouts: "Thanh toán",
      tools: "Công cụ",
    },
    stats: {
      totalEarnings: "Tổng thu nhập",
      followers: "Người theo dõi",
      designSales: "Doanh số thiết kế",
      teachingRevenue: "Doanh thu giảng dạy",
    },
    vsPrevSuffix: "so với Th4",
    earningsOverview: "Tổng quan thu nhập",
    earningsChartLabel: "Thu nhập trong khoảng thời gian đã chọn",
    recentActivity: "Hoạt động gần đây",
    comingSoon: {
      analytics: {
        title: "Phân tích đang được chuẩn bị",
        description: "Xu hướng chuyên sâu về người theo dõi, lượt tiếp cận và khách hàng quay lại sẽ sớm ra mắt.",
      },
      payouts: {
        title: "Thanh toán, tinh gọn hơn",
        description: "Theo dõi các khoản chuyển tiền và sao kê tại đây khi tính năng thanh toán ra mắt.",
      },
      tools: {
        title: "Bộ công cụ của nghệ sĩ",
        description: "Lên lịch, khuyến mãi và công cụ studio sẽ xuất hiện tại mục này.",
      },
      bookings: {
        title: "Lịch hẹn, gọn trong một nơi",
        description: "Các lịch hẹn sắp tới và đã qua sẽ hiển thị tại đây khi tính năng đặt lịch ra mắt.",
      },
      clients: {
        title: "Danh sách khách hàng",
        description: "Hồ sơ khách hàng, lịch sử và ghi chú sẽ sớm ra mắt.",
      },
      sales: {
        title: "Doanh thu, nhìn một cái là rõ",
        description: "Bảng phân tích doanh số thiết kế, khóa học và sản phẩm đang được hoàn thiện.",
      },
    },
  },

  studioMenu: {
    title: "Menu",
    profileSubtitle: "Nghệ sĩ",
    rows: {
      editProfile: "Chỉnh sửa hồ sơ",
      services: "Dịch vụ & giá",
      availability: "Lịch trống",
      payoutSettings: "Cài đặt thanh toán",
      notifications: "Thông báo",
      helpCenter: "Trung tâm trợ giúp",
    },
    crossoverTitle: "OAK Khách hàng",
    crossoverBody: "Xem ứng dụng theo góc nhìn của khách hàng.",
    switchToClient: "Chuyển sang chế độ khách hàng",
  },

  account: {
    title: "Hồ sơ",
    guestName: "Tyler",
    guestSubtitle: "Khách",
    rows: {
      settings: "Cài đặt",
      paymentMethods: "Phương thức thanh toán",
      help: "Trợ giúp",
    },
    studioBadge: "STUDIO",
    studioCardTitle: "OAK Studio",
    studioCardBody: "Quản lý dịch vụ, thu nhập và khách hàng của bạn.",
    switchToStudio: "Chuyển sang OAK Studio",
  },

  comingSoon: {
    subtitle: "Tính năng này sắp ra mắt.",
    labels: {
      bookings: "Lịch hẹn",
      messages: "Tin nhắn",
      saved: "Đã lưu",
      notFound: "Không tìm thấy",
    },
  },
};
