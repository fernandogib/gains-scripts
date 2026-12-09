// -----------------------------------------------------------
//  HELPER: jalan langsung kalau DOM sudah siap, kalau belum tunggu.
//  Ini bikin file aman dipakai dengan defer (kode tanggal tidak hilang).
// -----------------------------------------------------------
function ready(fn) {
  if (document.readyState !== "loading") {
    fn();
  } else {
    document.addEventListener("DOMContentLoaded", fn);
  }
}

ready(function () {
  var now = new Date();

  // format: "Jul. 28th 2026"
  function fmtCustom(d) {
    var months = [
      "Jan.",
      "Feb.",
      "Mar.",
      "Apr.",
      "May",
      "Jun.",
      "Jul.",
      "Aug.",
      "Sep.",
      "Oct.",
      "Nov.",
      "Dec.",
    ];
    var day = d.getDate();
    var suffix =
      day % 10 == 1 && day != 11
        ? "st"
        : day % 10 == 2 && day != 12
        ? "nd"
        : day % 10 == 3 && day != 13
        ? "rd"
        : "th";
    return months[d.getMonth()] + " " + day + suffix + " " + d.getFullYear();
  }

  // sell out date (3 hari dari sekarang)
  var flavorSellOutDate = new Date(now);
  flavorSellOutDate.setDate(now.getDate() + 3);
  document.querySelectorAll(".flavorselloutdate").forEach(function (el) {
    el.textContent = fmtCustom(flavorSellOutDate);
  });

  // restocked (4 hari sebelum hari ini)
  var flavorRestocked = new Date(now);
  flavorRestocked.setDate(now.getDate() - 4);
  document.querySelectorAll(".flavorrestocked").forEach(function (el) {
    el.textContent = fmtCustom(flavorRestocked);
  });
});

//      _  _
//    _| || |_    ______  __  ______  _______
//   |_  ..  _|  |  ____||  ||   ___||_     _|
//   |_      _|  | |  __ |  ||  ___|   |   |
//     |_||_|    |_|__  ||__||__|      |___|
//                ____  ____  ____  ____  ____
//               /  _ \/  _ \/  _ \/  _ \/  _ \
//               | | //| | //| | //| | //| | //
//               | |// | |// | |// | |// | |//
//               \__/  \__/  \__/  \__/  \__/
// -----------------------------------------------------------
//  CUSTOM GIFT ORDER ARRIVAL
// -----------------------------------------------------------

ready(function () {
  var deadline = new Date();
  deadline.setDate(deadline.getDate() + 3);

  var options = { month: "short", day: "numeric" };
  var formatted = deadline.toLocaleDateString("en-US", options);

  var elements = document.querySelectorAll(".giftinfocopy");
  elements.forEach(function (el) {
    el.textContent = "Exclusive FREE Gifts on Orders by " + formatted;
  });
});

//            ______
//         .-'      `-.
//       .'  ________  `.      ____  _      ____  ____   ____  _
//      /   /  ____  \   \    / ___|| |    / __ \| __ ) / ___|| |
//     /   /  /    \  \   \  | |  _ | |   | |  | |  _ \|  _ \ | |
//    |   |  |      |  |   | | |_| || |___| |__| | |_) | |_) || |___
//    |   |  |      |  |   |  \____||_____|\____/|____/|____/|_____|
//     \   \  \____/  /   /
//      \   \________/   /
//       `.            .'
//         `-.______.-'

//for reviews
const swiper_reviewtext = new Swiper(".swiper.is-reviewtext", {
  enabled: true,
  // Optional parameters
  direction: "horizontal",
  loop: true,
  slidesPerView: "1",
  //to add some space
  // slidesOffsetAfter: 16,
  // spaceBetween: 8,

  // If we need pagination
  pagination: {
    el: ".swiper-pagination",
  },

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button_reviewtext_next",
    prevEl: ".swiper-button_reviewtext_previous",
  },

  // And if we need scrollbar
  scrollbar: {
    el: ".swiper-scrollbar",
  },

  autoplay: {
    delay: 3000,
  },

  breakpoints: {
    // when window width is >= 320px
    990: {
      enabled: true,
      loop: true,
      slidesPerView: "3",
      //   slidesPerView: 2.5,
      spaceBetween: 16,
    },
    768: {
      enabled: true,
      loop: true,
      slidesPerView: "2",
      //   slidesPerView: 2.5,
      spaceBetween: 16,
    },
  },
});

//   ___  __    _  _______  ______         _______  ______
//  |   ||  |  | ||       ||      |       |       ||    _ |
//  |   ||   |_| ||_     _||__    | ____  |       ||   | ||
//  |   ||       |  |   |     |   ||____| |       ||   |_||_
//  |   ||  _    |  |   |    /   /        |      _||    __  |
//  |   || | |   |  |   |   /   /_        |     |_ |   |  | |
//  |___||_|  |__|  |___|  |______|       |_______||___|  |_|
//

//for before after instantized
const swiper_beforeafter = new Swiper(".swiper.is-before_after", {
  enabled: true,
  // Optional parameters
  direction: "horizontal",
  loop: true,
  slidesPerView: "1",
  //to add some space
  slidesOffsetAfter: 16,
  spaceBetween: 8,

  // If we need pagination
  pagination: {
    el: ".swiper-pagination",
  },

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button_beforeafter_next",
    prevEl: ".swiper-button_beforeafter_previous",
  },

  // And if we need scrollbar
  scrollbar: {
    el: ".swiper-scrollbar",
  },

  autoplay: {
    delay: 3000,
  },

  breakpoints: {
    // when window width is >= 320px
    990: {
      enabled: true,
      slidesPerView: "3",
      //   slidesPerView: 2.5,
      // spaceBetween: 16,
    },
    768: {
      enabled: true,
      slidesPerView: "2",
      //   slidesPerView: 2.5,
      // spaceBetween: 16,
    },
  },
});

//for before after review
const swiper_isreviews = new Swiper(".swiper.is-reviews", {
  // Optional parameters
  direction: "horizontal",
  loop: true,
  slidesPerView: "1",
  //to add some space
  // slidesOffsetAfter: 200,
  slidesOffsetAfter: 16,
  spaceBetween: 8,

  // If we need pagination
  pagination: {
    el: ".swiper-pagination",
  },

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button_reviews_next",
    prevEl: ".swiper-button_reviews_previous",
  },

  // And if we need scrollbar
  scrollbar: {
    el: ".swiper-scrollbar",
  },

  autoplay: {
    delay: 3000,
  },

  breakpoints: {
    // when window width is >= 320px
    990: {
      enabled: true,
      slidesPerView: "4",
      //   slidesPerView: 2.5,
      // spaceBetween: 16,
    },
    768: {
      enabled: true,
      slidesPerView: "2",
      //   slidesPerView: 2.5,
      // spaceBetween: 16,
    },
  },
});

//for review under the top fold
const swiper_isreviewssmall = new Swiper(".swiper.is-reviews-small", {
  // Optional parameters
  direction: "horizontal",
  loop: true,
  slidesPerView: "4",
  //to add some space
  // slidesOffsetAfter: 200,
  slidesOffsetAfter: 16,
  spaceBetween: 8,

  // If we need pagination
  pagination: {
    el: ".swiper-pagination",
  },

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button_reviewssmall_next",
    prevEl: ".swiper-button_reviewssmall_previous",
  },

  // And if we need scrollbar
  scrollbar: {
    el: ".swiper-scrollbar",
  },

  autoplay: {
    delay: 3000,
  },

  breakpoints: {
    // when window width is >= 320px
    990: {
      enabled: true,
      slidesPerView: "6",
      //   slidesPerView: 2.5,
      // spaceBetween: 16,
    },
    768: {
      enabled: true,
      slidesPerView: "4",
      //   slidesPerView: 2.5,
      // spaceBetween: 16,
    },
  },
});

//for scoop
const swiper_scoop = new Swiper(".swiper.is-scoop", {
  enabled: true,
  // Optional parameters
  direction: "horizontal",
  loop: false,
  slidesPerView: "1",
  //to add some space
  slidesOffsetAfter: 16,
  spaceBetween: 8,

  // If we need pagination
  pagination: {
    el: ".swiper-pagination",
  },

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button_scoop_next",
    prevEl: ".swiper-button_scoop_previous",
  },

  // And if we need scrollbar
  scrollbar: {
    el: ".swiper-scrollbar",
  },

  autoplay: {
    delay: 3000,
  },

  breakpoints: {
    // when window width is >= 320px
    990: {
      enabled: false,
      loop: false,
      slidesPerView: "3",
      //   slidesPerView: 2.5,
      spaceBetween: 16,
    },
    768: {
      enabled: true,
      loop: false,
      slidesPerView: "2",
      //   slidesPerView: 2.5,
      spaceBetween: 16,
    },
  },
});

//for before after female bloat
const swiper_bloat = new Swiper(".swiper.is_bloat", {
  enabled: true,
  // Optional parameters
  direction: "horizontal",
  loop: true,
  slidesPerView: "2",
  //to add some space
  slidesOffsetAfter: 16,
  spaceBetween: 8,

  // If we need pagination
  pagination: {
    el: ".swiper-pagination",
  },

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button_isbloat_next",
    prevEl: ".swiper-button_isbloat_previous",
  },

  // And if we need scrollbar
  scrollbar: {
    el: ".swiper-scrollbar",
  },

  autoplay: {
    delay: 3000,
  },

  breakpoints: {
    // when window width is >= 320px
    990: {
      enabled: false,
      slidesPerView: "3",
      //   slidesPerView: 2.5,
      // spaceBetween: 16,
    },
    768: {
      enabled: true,
      slidesPerView: "2",
      //   slidesPerView: 2.5,
      // spaceBetween: 16,
    },
  },
});

//for gallery IC-CR Rev on the event of G-Wagon
const swiper_eventcr = new Swiper(".swiper.is-eventcr", {
  enabled: true,
  // Optional parameters
  direction: "horizontal",
  loop: false,
  slidesPerView: "1",
  //to add some space
  slidesOffsetAfter: 16,
  spaceBetween: 8,

  // If we need pagination
  pagination: {
    el: ".swiper-pagination",
  },

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button_eventcr_next",
    prevEl: ".swiper-button_eventcr_previous",
  },

  // And if we need scrollbar
  scrollbar: {
    el: ".swiper-scrollbar",
  },

  autoplay: {
    delay: 3000,
  },

  breakpoints: {
    // when window width is >= 320px
    990: {
      enabled: true,
      loop: false,
      slidesPerView: "3",
      //   slidesPerView: 2.5,
      spaceBetween: 16,
    },
    768: {
      enabled: true,
      loop: false,
      slidesPerView: "2",
      //   slidesPerView: 2.5,
      spaceBetween: 16,
    },
  },
});

//  _  _  _  _____  ____  _  __ _____  _   _  _____
// | || || |/  _  \|  _ \| |/ /|  _  \| | | ||_   _|
// | || || || | | || |_) |   / | | | || | | |  | |
// | || || || | | ||  _  |   \ | | | || | | |  | |
// | \_/ \_|| |_| || | \ \| |\ \| |_| || |_| |  | |
//  \___/___/\_____/|_|  \_|_| \_\_____/ \___/   |_|
//   ____   ____  _   _  ____  __    __
//  / ___| /    \| \ | ||  _ \ \ \  / /
// | |    |  / \ ||  \| || | \ \ \ \/ /
// | |    |  | | ||     || | | |  \  /
// | |___ |  \ / || |\  || |_/ /  / /
//  \____| \____/ |_| \_||____/  /_/
//

//for workout candy////////////////////////////////////////////////////////////
const swiper_after_workout_candy = new Swiper(
  ".swiper.is-after_workout_candy",
  {
    enabled: true,
    // Optional parameters
    direction: "horizontal",
    loop: false,
    slidesPerView: "1",
    //to add some space
    // slidesOffsetAfter: 16,
    spaceBetween: 24,

    // If we need pagination
    pagination: {
      el: ".swiper-pagination",
    },

    // Navigation arrows
    navigation: {
      nextEl: ".swiper-button_afterworkoutcandy_next",
      prevEl: ".swiper-button_afterworkoutcandy_previous",
    },

    // And if we need scrollbar
    scrollbar: {
      el: ".swiper-scrollbar",
    },

    autoplay: {
      delay: 3000,
    },

    breakpoints: {
      // when window width is >= 320px
      990: {
        enabled: false,
        loop: false,
        slidesPerView: "3",
        //   slidesPerView: 2.5,
        // slidesOffsetAfter: 16,
        spaceBetween: 16,
      },
      768: {
        enabled: true,
        loop: false,
        slidesPerView: "2",
        //   slidesPerView: 2.5,
        // slidesOffsetAfter: 16,
        spaceBetween: 16,
      },
    },
  }
);

//   ____                 _  _  _   _   ____   ___   _   _
//  / ___|               | || || | / \ / ___| / _ \ | \ | |
// | |  _  _____  _____  | || || |/ _ \ |  _ | | | ||  \| |
// | |_| ||_____||_____| | || || / ___ \ |_| || |_| || |\  |
//  \____|               |_||_||_/   \_\____| \___/ |_| \_|
//

///for G-Wagon
const swiper_istrustgib_gwag = new Swiper(".swiper.is-trustgib_gwag", {
  enabled: true,
  // Optional parameters
  direction: "horizontal",
  loop: false,
  slidesPerView: "1",
  //to add some space
  slidesOffsetAfter: 16,
  spaceBetween: 8,

  // If we need pagination
  pagination: {
    el: ".swiper-pagination",
  },

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button_trustgib_gwag_next",
    prevEl: ".swiper-button_trustgib_gwag_previous",
  },

  // And if we need scrollbar
  scrollbar: {
    el: ".swiper-scrollbar",
  },

  autoplay: {
    delay: 3000,
  },

  breakpoints: {
    // when window width is >= 320px
    990: {
      enabled: false,
      loop: false,
      slidesPerView: "3",
      //   slidesPerView: 2.5,
      spaceBetween: 16,
    },
    768: {
      enabled: true,
      loop: false,
      slidesPerView: "2",
      //   slidesPerView: 2.5,
      spaceBetween: 16,
    },
  },
});

const swiper_howitwork_gwag = new Swiper(".swiper.is_howitworks_gwag", {
  enabled: true,
  // Optional parameters
  direction: "horizontal",
  loop: false,
  slidesPerView: "1",
  //to add some space
  slidesOffsetAfter: 16,
  spaceBetween: 8,

  // If we need pagination
  pagination: {
    el: ".swiper-pagination",
  },

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button_howitworks_gwag_next",
    prevEl: ".swiper-button_howitworks_gwag_previous",
  },

  // And if we need scrollbar
  scrollbar: {
    el: ".swiper-scrollbar",
  },

  autoplay: {
    delay: 3000,
  },

  breakpoints: {
    // when window width is >= 320px
    990: {
      enabled: false,
      loop: false,
      slidesPerView: "3",
      //   slidesPerView: 2.5,
      spaceBetween: 16,
    },
    768: {
      enabled: true,
      loop: false,
      slidesPerView: "2",
      //   slidesPerView: 2.5,
      spaceBetween: 16,
    },
  },
});

//  _____  _____  _____  __  __   ____  _
// |  __ \|  __ \|_   _||  \/  | / __ \| |
// | |__) | |__) | | |  | \  / || |  | | |
// |  ___/|  _  /  | |  | |\/| || |  | | |
// | |    | | \ \ _| |_ | |  | || |__| | |____
// |_|    |_|  \_|_____||_|  |_| \____/|______|
//  _____  _    _  ______  ______  _   _
// |  __ \| |  | ||  ____||  ____|| \ | |
// | |  | | |  | || |__   | |__   |  \| |
// | |  | | |  | ||  __|  |  __|  | . ` |
// | |__| | |__| || |____ | |____ | |\  |
//  \___\_\\____/ |______||______||_| \_|

//for primal queen -> how to
const swiper_howitwork_queen = new Swiper(".swiper.is-howtouse-queen", {
  enabled: true,
  // Optional parameters
  direction: "horizontal",
  loop: false,
  slidesPerView: "1",
  //to add some space
  slidesOffsetAfter: 16,
  spaceBetween: 8,

  // If we need pagination
  pagination: {
    el: ".swiper-pagination",
  },

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button_howto_queen_next",
    prevEl: ".swiper-button_howto_queen_previous",
  },

  // And if we need scrollbar
  scrollbar: {
    el: ".swiper-scrollbar",
  },

  autoplay: {
    delay: 3000,
  },

  breakpoints: {
    // when window width is >= 320px
    990: {
      enabled: false,
      loop: false,
      slidesPerView: "3",
      //   slidesPerView: 2.5,
      spaceBetween: 16,
    },
    768: {
      enabled: true,
      loop: false,
      slidesPerView: "2",
      //   slidesPerView: 2.5,
      spaceBetween: 16,
    },
  },
});

//  _______  _______  __   __  _______  ___      _______
// |       ||       ||  |_|  ||   _   ||   |    |       |
// |    ___||    ___||       ||  |_|  ||   |    |    ___|
// |   |___ |   |___ |       ||       ||   |    |   |___
// |    ___||    ___||       ||       ||   |___ |    ___|
// |   |    |   |___ | ||_|| ||   _   ||       ||   |___
// |___|    |_______||_|   |_||__| |__||_______||_______|
//  _______  ___      _______  _______  _______
// |  _    ||   |    |       ||   _   ||       |
// | |_|   ||   |    |   _   ||  |_|  ||_     _|
// |       ||   |    |  | |  ||       |  |   |
// |  _    ||   |___ |  |_|  ||       |  |   |
// | |_|   ||       ||       ||   _   |  |   |
// |_______||_______||_______||__| |__|  |___|
// -----------------------------------------------------------

//for fm bloat
const swiper_fmbloat = new Swiper(".swiper.is-fmbloat", {
  enabled: true,
  // Optional parameters
  direction: "horizontal",
  loop: false,
  slidesPerView: "1",
  //to add some space
  slidesOffsetAfter: 16,
  spaceBetween: 8,

  // If we need pagination
  pagination: {
    el: ".swiper-pagination",
  },

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button_fmbloat_next",
    prevEl: ".swiper-button_fmbloat_previous",
  },

  // And if we need scrollbar
  scrollbar: {
    el: ".swiper-scrollbar",
  },

  autoplay: {
    delay: 3000,
  },

  breakpoints: {
    // when window width is >= 320px
    990: {
      enabled: true,
      loop: true,
      slidesPerView: "3",
      //   slidesPerView: 2.5,
      spaceBetween: 16,
    },
    768: {
      enabled: true,
      loop: true,
      slidesPerView: "2",
      //   slidesPerView: 2.5,
      spaceBetween: 16,
    },
  },
});

//  _______  _______  _______  _______
// |       ||       ||       ||       |
// |_     _||    ___||  _____||_     _|
//   |   |  |   |___ |_____  |  |   |
//   |   |  |    ___| _____| |  |   |
//   |   |  |   |___ |_______|  |   |
//   |___|  |_______||_______|  |___|
//  _______  _______  ___  __    _  _______
// |       ||   _   ||   ||  |  | ||       |
// |    ___||  |_|  ||   ||   |_| ||  _____|
// |   | __ |       ||   ||       ||_____  |
// |   ||  ||       ||   ||  _    | _____| |
// |   |_| ||   _   ||   || | |   ||_______|
// |_______||__| |__||___||_|  |__||_______|
// -----------------------------------------------------------

//for t_gain_attention
const swiper_tgain_attention = new Swiper(".swiper.is-tg_attention", {
  enabled: true,
  // Optional parameters
  direction: "horizontal",
  loop: true,
  slidesPerView: "1",
  //to add some space
  // slidesOffsetAfter: 16,
  spaceBetween: 8,

  // If we need pagination
  pagination: {
    el: ".swiper-pagination",
  },

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button_tgain_attention_next",
    prevEl: ".swiper-button_tgain_attention_previous",
  },

  // And if we need scrollbar
  scrollbar: {
    el: ".swiper-scrollbar",
  },

  autoplay: {
    delay: 3000,
  },

  breakpoints: {
    // when window width is >= 320px
    990: {
      enabled: true,
      loop: true,
      slidesPerView: "3",
      //   slidesPerView: 2.5,
      spaceBetween: 16,
    },
    768: {
      enabled: true,
      loop: true,
      slidesPerView: "2",
      //   slidesPerView: 2.5,
      spaceBetween: 16,
    },
  },
});

//for t_gain_attention
const swiper_board_testgain = new Swiper(".swiper.is-board_testgain", {
  enabled: true,
  // Optional parameters
  direction: "horizontal",
  loop: true,
  slidesPerView: "1",
  //to add some space
  // slidesOffsetAfter: 16,
  spaceBetween: 8,

  // If we need pagination
  pagination: {
    el: ".swiper-pagination",
  },

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button_board_testgain_next",
    prevEl: ".swiper-button_board_testgain_previous",
  },

  // And if we need scrollbar
  scrollbar: {
    el: ".swiper-scrollbar",
  },

  autoplay: {
    delay: 3000,
  },

  breakpoints: {
    // when window width is >= 320px
    990: {
      enabled: false,
      loop: true,
      slidesPerView: "3",
      //   slidesPerView: 2.5,
      spaceBetween: 16,
    },
    768: {
      enabled: true,
      loop: true,
      slidesPerView: "2",
      //   slidesPerView: 2.5,
      spaceBetween: 16,
    },
  },
});

//  8888888b.   .d88888b.        8888888888 .d8888b.
//  888   Y88b d88P" "Y88b          888    d88P  Y88b
//  888    888 888     888          888    Y88b.
//  888   d88P 888     888          888     "Y888b.
//  8888888P"  888     888          888        "Y88b.
//  888        888 Y8b 888          888          "888
//  888        Y88b.Y8b88P          888    Y88b  d88P
//  888         "Y888888"           888     "Y8888P"
//                    Y8b
//   .d8888b.         d8888 8888888 888b    888  .d8888b.
//  d88P  Y88b       d88888   888   8888b   888 d88P  Y88b
//  888    888      d88P888   888   88888b  888 Y88b.
//  888            d88P 888   888   888Y88b 888  "Y888b.
//  888  88888    d88P  888   888   888 Y88b888     "Y88b.
//  888    888   d88P   888   888   888  Y88888       "888
//  Y88b  d88P  d8888888888   888   888   Y8888 Y88b  d88P
//   "Y8888P88 d88P     888 8888888 888    Y888  "Y8888P"
// -----------------------------------------------------------------------------

//for Primal queen t_gain_review_at_hero
const swiper_tg_hero_review = new Swiper(".swiper.is-review_tghr", {
  enabled: true,
  // Optional parameters
  direction: "horizontal",
  loop: true,
  slidesPerView: "1",
  //to add some space
  slidesOffsetAfter: 16,
  spaceBetween: 8,

  // If we need pagination
  pagination: {
    el: ".swiper-pagination",
    type: "bullets",
  },

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button_rv_tghr_next",
    prevEl: ".swiper-button_rv_tghr_previous",
  },

  // And if we need scrollbar
  scrollbar: {
    el: ".swiper-scrollbar",
  },

  autoplay: {
    delay: 3000,
  },

  breakpoints: {
    // when window width is >= 320px
    990: {
      enabled: true,
      loop: true,
      slidesPerView: "2",
      //   slidesPerView: 2.5,
      spaceBetween: 16,
    },
    768: {
      enabled: true,
      loop: true,
      slidesPerView: "2",
      //   slidesPerView: 2.5,
      spaceBetween: 16,
    },
  },
});

//for testgain how to use
const swiper_tg_htu = new Swiper(".swiper.is-tg_htu", {
  enabled: true,
  // Optional parameters
  direction: "horizontal",
  loop: false,
  slidesPerView: "1",
  //to add some space
  slidesOffsetAfter: 16,
  spaceBetween: 8,

  // If we need pagination
  pagination: {
    el: ".swiper-pagination",
  },

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button_tghtu_next",
    prevEl: ".swiper-button_tghtu_previous",
  },

  // And if we need scrollbar
  scrollbar: {
    el: ".swiper-scrollbar",
  },

  autoplay: {
    delay: 3000,
  },

  breakpoints: {
    // when window width is >= 320px
    990: {
      enabled: false,
      loop: false,
      slidesPerView: "3",
      //   slidesPerView: 2.5,
      spaceBetween: 16,
    },
    768: {
      enabled: true,
      loop: false,
      slidesPerView: "2",
      //   slidesPerView: 2.5,
      spaceBetween: 16,
    },
  },
});

//   ___ ___ __  __   _   _    ___     ___  _    ___   _ _____
//  / __| __|  \/  | /_\ | |  | __|   | _ )| |  / _ \ /_\_   _|
//  | _|| _|| |\/| |/ _ \| |__| _|    | _ \| |__| (_) / _ \| |
//  |_| |___|_|  |_/_/   \_|____|___| |___/|____\___/_/   \_\_|
//                             |___|
//   ___   _    ___ ___
//  | _ \ /_\  / __| __|
//  |  _// _ \| (__| _|
//  |_| /_/   \_\___|___|
// -----------------------------------------------------------------------------
//for female bloat page

const swiper_isreviews_fmbl = new Swiper(".swiper.is-reviews_fm-bl", {
  // Optional parameters
  direction: "horizontal",
  loop: true,
  slidesPerView: "1",
  //to add some space
  // slidesOffsetAfter: 200,
  slidesOffsetAfter: 16,
  spaceBetween: 8,

  // If we need pagination
  pagination: {
    el: ".swiper-pagination",
  },

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button_reviews_fm-bl_next",
    prevEl: ".swiper-button_reviews_fm-bl_previous",
  },

  // And if we need scrollbar
  scrollbar: {
    el: ".swiper-scrollbar",
  },

  autoplay: {
    delay: 3000,
  },

  breakpoints: {
    // when window width is >= 320px
    990: {
      enabled: false,
      slidesPerView: "4",
      //   slidesPerView: 2.5,
      // spaceBetween: 16,
    },
    768: {
      enabled: true,
      slidesPerView: "2",
      //   slidesPerView: 2.5,
      // spaceBetween: 16,
    },
  },
});

//  __   __  _______  __   __  _______  __    _      _   _   _______
// |  | |  ||       ||  |_|  ||       ||  |  | |    | | | | |  _    |
// |  |_|  ||   _   ||       ||    ___||   |_| |    | |_| | | | |   |
// |       ||  | |  ||       ||   |___ |       |    |       || | |   |
// |       ||  |_|  ||       ||    ___||  _    |    |___    || |_|   |
// |   _   ||       || ||_|| ||   |___ | | |   |        |   ||       |
// |__| |__||_______||_|   |_||_______||_|  |__|        |___||_______|

//for before after review
const swiper_isreviews_w40 = new Swiper(".swiper.is-reviews_w40", {
  // Optional parameters
  direction: "horizontal",
  loop: true,
  slidesPerView: "2",
  //to add some space
  // slidesOffsetAfter: 200,
  slidesOffsetAfter: 16,
  spaceBetween: 8,

  // If we need pagination
  pagination: {
    el: ".swiper-pagination",
  },

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button_reviews_w40_next",
    prevEl: ".swiper-button_reviews_w40_previous",
  },

  // And if we need scrollbar
  scrollbar: {
    el: ".swiper-scrollbar",
  },

  autoplay: {
    delay: 3000,
  },

  breakpoints: {
    // when window width is >= 320px
    990: {
      enabled: true,
      slidesPerView: "3",
      //   slidesPerView: 2.5,
      // spaceBetween: 16,
    },
    768: {
      enabled: true,
      slidesPerView: "2",
      //   slidesPerView: 2.5,
      // spaceBetween: 16,
    },
  },
});

//   ___    _    ___  ___   __  __ ___ _
//  / __|  /_\  | _ \| _ \ /  \/  | __| |
// | (__  / _ \ |   /|   /| |\/| | _|| |__
//  \___|/_/ \_\|_|_\|_|_\|_|  |_|___|____|
//
// __   __ _   _  _ ___ _    _      _
// \ \ / //_\ | \| |_ _| |  | |    /_\
//  \ V // _ \| .` || || |__| |__ / _ \
//   \_//_/ \_\_|\_|___|____|____/_/ \_\
// ------------------------------------------

const swiper_crml_info = new Swiper(".swiper.is-crml_info", {
  enabled: true,
  // Optional parameters
  direction: "horizontal",
  loop: false,
  slidesPerView: "1",
  //to add some space
  slidesOffsetAfter: 16,
  spaceBetween: 8,

  // If we need pagination
  pagination: {
    el: ".swiper-pagination",
  },

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button_crml_info_next",
    prevEl: ".swiper-button_crml_info_previous",
  },

  // And if we need scrollbar
  scrollbar: {
    el: ".swiper-scrollbar",
  },

  autoplay: {
    delay: 3000,
  },

  breakpoints: {
    // when window width is >= 320px
    990: {
      enabled: false,
      loop: false,
      slidesPerView: "3",
      //   slidesPerView: 2.5,
      spaceBetween: 16,
    },
    768: {
      enabled: true,
      loop: false,
      slidesPerView: "2",
      //   slidesPerView: 2.5,
      spaceBetween: 16,
    },
  },
});
