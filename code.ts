// This plugin will display Figma variables in a list format.

// This file holds the main code for plugins. Code in this file has access to
// the *figma document* via the figma global object.
// You can access browser APIs in the <script> tag inside "ui.html" which has a
// full browser environment (See https://www.figma.com/plugin-docs/how-plugins-run).

// Token templates for spacing and sizes with 4px and 8px grid systems

interface TokenTemplate {
  spacing?: Record<string, { value: string }>;
  sizes?: Record<string, { value: string }>;
}

interface TokenTemplates {
  rem: TokenTemplate;
  px: TokenTemplate;
}

interface GridSystem {
  name: string;
  baseUnit: number;
  description: string;
}

const GRID_SYSTEMS: GridSystem[] = [
  {
    name: '4px',
    baseUnit: 4,
    description: '4px grid system (0.25rem base unit)'
  },
  {
    name: '8px',
    baseUnit: 8,
    description: '8px grid system (0.5rem base unit)'
  }
];

// 4px grid system tokens - 2px increments (0.5 steps)
const TOKENS_4PX: TokenTemplates = {
  rem: {
    spacing: {
      0: { value: "0" }, // 0px
      0.5: { value: "0.125rem" }, // 2px
      1: { value: "0.25rem" }, // 4px
      1.5: { value: "0.375rem" }, // 6px
      2: { value: "0.5rem" }, // 8px
      2.5: { value: "0.625rem" }, // 10px
      3: { value: "0.75rem" }, // 12px
      3.5: { value: "0.875rem" }, // 14px
      4: { value: "1rem" }, // 16px
      4.5: { value: "1.125rem" }, // 18px
      5: { value: "1.25rem" }, // 20px
      5.5: { value: "1.375rem" }, // 22px
      6: { value: "1.5rem" }, // 24px
      6.5: { value: "1.625rem" }, // 26px
      7: { value: "1.75rem" }, // 28px
      7.5: { value: "1.875rem" }, // 30px
      8: { value: "2rem" }, // 32px
      8.5: { value: "2.125rem" }, // 34px
      9: { value: "2.25rem" }, // 36px
      10: { value: "2.5rem" }, // 40px
      11: { value: "2.75rem" }, // 44px
      12: { value: "3rem" }, // 48px
      13: { value: "3.25rem" }, // 52px
      14: { value: "3.5rem" }, // 56px
      15: { value: "3.75rem" }, // 60px
      16: { value: "4rem" }, // 64px
      17: { value: "4.25rem" }, // 68px
      18: { value: "4.5rem" }, // 72px
      19: { value: "4.75rem" }, // 76px
      20: { value: "5rem" }, // 80px
      22: { value: "5.5rem" }, // 88px
      24: { value: "6rem" }, // 96px
      26: { value: "6.5rem" }, // 104px
      28: { value: "7rem" }, // 112px
      30: { value: "7.5rem" }, // 120px
      32: { value: "8rem" }, // 128px
      36: { value: "9rem" }, // 144px
      40: { value: "10rem" }, // 160px
      44: { value: "11rem" }, // 176px
      48: { value: "12rem" }, // 192px
      52: { value: "13rem" }, // 208px
      56: { value: "14rem" }, // 224px
      60: { value: "15rem" }, // 240px
      64: { value: "16rem" }, // 256px
      72: { value: "18rem" }, // 288px
      80: { value: "20rem" }, // 320px
      96: { value: "24rem" }, // 384px
      112: { value: "28rem" }, // 448px
      128: { value: "32rem" }, // 512px
      144: { value: "36rem" }, // 576px
      160: { value: "40rem" }, // 640px
      176: { value: "44rem" }, // 704px
      192: { value: "48rem" }, // 768px
      208: { value: "52rem" }, // 832px
      224: { value: "56rem" }, // 896px
      240: { value: "60rem" }, // 960px
      256: { value: "64rem" }, // 1024px
    },
    sizes: {
      0: { value: "0" }, // 0px
      0.5: { value: "0.125rem" }, // 2px
      1: { value: "0.25rem" }, // 4px
      1.5: { value: "0.375rem" }, // 6px
      2: { value: "0.5rem" }, // 8px
      2.5: { value: "0.625rem" }, // 10px
      3: { value: "0.75rem" }, // 12px
      3.5: { value: "0.875rem" }, // 14px
      4: { value: "1rem" }, // 16px
      4.5: { value: "1.125rem" }, // 18px
      5: { value: "1.25rem" }, // 20px
      5.5: { value: "1.375rem" }, // 22px
      6: { value: "1.5rem" }, // 24px
      6.5: { value: "1.625rem" }, // 26px
      7: { value: "1.75rem" }, // 28px
      7.5: { value: "1.875rem" }, // 30px
      8: { value: "2rem" }, // 32px
      8.5: { value: "2.125rem" }, // 34px
      9: { value: "2.25rem" }, // 36px
      10: { value: "2.5rem" }, // 40px
      11: { value: "2.75rem" }, // 44px
      12: { value: "3rem" }, // 48px
      13: { value: "3.25rem" }, // 52px
      14: { value: "3.5rem" }, // 56px
      15: { value: "3.75rem" }, // 60px
      16: { value: "4rem" }, // 64px
      17: { value: "4.25rem" }, // 68px
      18: { value: "4.5rem" }, // 72px
      19: { value: "4.75rem" }, // 76px
      20: { value: "5rem" }, // 80px
      22: { value: "5.5rem" }, // 88px
      24: { value: "6rem" }, // 96px
      26: { value: "6.5rem" }, // 104px
      28: { value: "7rem" }, // 112px
      30: { value: "7.5rem" }, // 120px
      32: { value: "8rem" }, // 128px
      36: { value: "9rem" }, // 144px
      40: { value: "10rem" }, // 160px
      44: { value: "11rem" }, // 176px
      48: { value: "12rem" }, // 192px
      52: { value: "13rem" }, // 208px
      56: { value: "14rem" }, // 224px
      60: { value: "15rem" }, // 240px
      64: { value: "16rem" }, // 256px
      72: { value: "18rem" }, // 288px
      80: { value: "20rem" }, // 320px
      96: { value: "24rem" }, // 384px
      112: { value: "28rem" }, // 448px
      128: { value: "32rem" }, // 512px
      144: { value: "36rem" }, // 576px
      160: { value: "40rem" }, // 640px
      176: { value: "44rem" }, // 704px
      192: { value: "48rem" }, // 768px
      208: { value: "52rem" }, // 832px
      224: { value: "56rem" }, // 896px
      240: { value: "60rem" }, // 960px
      256: { value: "64rem" }, // 1024px
      // Semantic sizes (responsive breakpoints)
      xs: { value: "20rem" }, // 320px
      sm: { value: "24rem" }, // 384px
      md: { value: "28rem" }, // 448px
      lg: { value: "32rem" }, // 512px
      xl: { value: "36rem" }, // 576px
      "2xl": { value: "42rem" }, // 672px
      "3xl": { value: "48rem" }, // 768px
      "4xl": { value: "56rem" }, // 896px
      "5xl": { value: "64rem" }, // 1024px
      "6xl": { value: "72rem" }, // 1152px
      "7xl": { value: "80rem" }, // 1280px
      // Special values
      full: { value: "100%" },
      screen: { value: "100vw" },
      min: { value: "min-content" },
      max: { value: "max-content" },
      fit: { value: "fit-content" },
      auto: { value: "auto" },
    }
  },
  px: {
    spacing: {
      0: { value: "0px" }, // 0px
      0.5: { value: "2px" }, // 2px
      1: { value: "4px" }, // 4px
      1.5: { value: "6px" }, // 6px
      2: { value: "8px" }, // 8px
      2.5: { value: "10px" }, // 10px
      3: { value: "12px" }, // 12px
      3.5: { value: "14px" }, // 14px
      4: { value: "16px" }, // 16px
      4.5: { value: "18px" }, // 18px
      5: { value: "20px" }, // 20px
      5.5: { value: "22px" }, // 22px
      6: { value: "24px" }, // 24px
      6.5: { value: "26px" }, // 26px
      7: { value: "28px" }, // 28px
      7.5: { value: "30px" }, // 30px
      8: { value: "32px" }, // 32px
      8.5: { value: "34px" }, // 34px
      9: { value: "36px" }, // 36px
      10: { value: "40px" }, // 40px
      11: { value: "44px" }, // 44px
      12: { value: "48px" }, // 48px
      13: { value: "52px" }, // 52px
      14: { value: "56px" }, // 56px
      15: { value: "60px" }, // 60px
      16: { value: "64px" }, // 64px
      17: { value: "68px" }, // 68px
      18: { value: "72px" }, // 72px
      19: { value: "76px" }, // 76px
      20: { value: "80px" }, // 80px
      22: { value: "88px" }, // 88px
      24: { value: "96px" }, // 96px
      26: { value: "104px" }, // 104px
      28: { value: "112px" }, // 112px
      30: { value: "120px" }, // 120px
      32: { value: "128px" }, // 128px
      36: { value: "144px" }, // 144px
      40: { value: "160px" }, // 160px
      44: { value: "176px" }, // 176px
      48: { value: "192px" }, // 192px
      52: { value: "208px" }, // 208px
      56: { value: "224px" }, // 224px
      60: { value: "240px" }, // 240px
      64: { value: "256px" }, // 256px
      72: { value: "288px" }, // 288px
      80: { value: "320px" }, // 320px
      96: { value: "384px" }, // 384px
      112: { value: "448px" }, // 448px
      128: { value: "512px" }, // 512px
      144: { value: "576px" }, // 576px
      160: { value: "640px" }, // 640px
      176: { value: "704px" }, // 704px
      192: { value: "768px" }, // 768px
      208: { value: "832px" }, // 832px
      224: { value: "896px" }, // 896px
      240: { value: "960px" }, // 960px
      256: { value: "1024px" }, // 1024px
    },
    sizes: {
      0: { value: "0px" }, // 0px
      0.5: { value: "2px" }, // 2px
      1: { value: "4px" }, // 4px
      1.5: { value: "6px" }, // 6px
      2: { value: "8px" }, // 8px
      2.5: { value: "10px" }, // 10px
      3: { value: "12px" }, // 12px
      3.5: { value: "14px" }, // 14px
      4: { value: "16px" }, // 16px
      4.5: { value: "18px" }, // 18px
      5: { value: "20px" }, // 20px
      5.5: { value: "22px" }, // 22px
      6: { value: "24px" }, // 24px
      6.5: { value: "26px" }, // 26px
      7: { value: "28px" }, // 28px
      7.5: { value: "30px" }, // 30px
      8: { value: "32px" }, // 32px
      8.5: { value: "34px" }, // 34px
      9: { value: "36px" }, // 36px
      10: { value: "40px" }, // 40px
      11: { value: "44px" }, // 44px
      12: { value: "48px" }, // 48px
      13: { value: "52px" }, // 52px
      14: { value: "56px" }, // 56px
      15: { value: "60px" }, // 60px
      16: { value: "64px" }, // 64px
      17: { value: "68px" }, // 68px
      18: { value: "72px" }, // 72px
      19: { value: "76px" }, // 76px
      20: { value: "80px" }, // 80px
      22: { value: "88px" }, // 88px
      24: { value: "96px" }, // 96px
      26: { value: "104px" }, // 104px
      28: { value: "112px" }, // 112px
      30: { value: "120px" }, // 120px
      32: { value: "128px" }, // 128px
      36: { value: "144px" }, // 144px
      40: { value: "160px" }, // 160px
      44: { value: "176px" }, // 176px
      48: { value: "192px" }, // 192px
      52: { value: "208px" }, // 208px
      56: { value: "224px" }, // 224px
      60: { value: "240px" }, // 240px
      64: { value: "256px" }, // 256px
      72: { value: "288px" }, // 288px
      80: { value: "320px" }, // 320px
      96: { value: "384px" }, // 384px
      112: { value: "448px" }, // 448px
      128: { value: "512px" }, // 512px
      144: { value: "576px" }, // 576px
      160: { value: "640px" }, // 640px
      176: { value: "704px" }, // 704px
      192: { value: "768px" }, // 768px
      208: { value: "832px" }, // 832px
      224: { value: "896px" }, // 896px
      240: { value: "960px" }, // 960px
      256: { value: "1024px" }, // 1024px
      // Semantic sizes (responsive breakpoints)
      xs: { value: "320px" }, // 320px
      sm: { value: "384px" }, // 384px
      md: { value: "448px" }, // 448px
      lg: { value: "512px" }, // 512px
      xl: { value: "576px" }, // 576px
      "2xl": { value: "672px" }, // 672px
      "3xl": { value: "768px" }, // 768px
      "4xl": { value: "896px" }, // 896px
      "5xl": { value: "1024px" }, // 1024px
      "6xl": { value: "1152px" }, // 1152px
      "7xl": { value: "1280px" }, // 1280px
      // Special values
      full: { value: "100%" },
      screen: { value: "100vw" },
      min: { value: "min-content" },
      max: { value: "max-content" },
      fit: { value: "fit-content" },
      auto: { value: "auto" },
    }
  }
};

// 8px grid system tokens - 4px increments (0.5 steps)
const TOKENS_8PX: TokenTemplates = {
  rem: {
    spacing: {
      0: { value: "0" }, // 0px
      0.5: { value: "0.25rem" }, // 4px
      1: { value: "0.5rem" }, // 8px
      1.5: { value: "0.75rem" }, // 12px
      2: { value: "1rem" }, // 16px
      2.5: { value: "1.25rem" }, // 20px
      3: { value: "1.5rem" }, // 24px
      3.5: { value: "1.75rem" }, // 28px
      4: { value: "2rem" }, // 32px
      4.5: { value: "2.25rem" }, // 36px
      5: { value: "2.5rem" }, // 40px
      5.5: { value: "2.75rem" }, // 44px
      6: { value: "3rem" }, // 48px
      6.5: { value: "3.25rem" }, // 52px
      7: { value: "3.5rem" }, // 56px
      7.5: { value: "3.75rem" }, // 60px
      8: { value: "4rem" }, // 64px
      8.5: { value: "4.25rem" }, // 68px
      9: { value: "4.5rem" }, // 72px
    10: { value: "5rem" }, // 80px
    11: { value: "5.5rem" }, // 88px
    12: { value: "6rem" }, // 96px
    13: { value: "6.5rem" }, // 104px
    14: { value: "7rem" }, // 112px
    15: { value: "7.5rem" }, // 120px
    16: { value: "8rem" }, // 128px
    18: { value: "9rem" }, // 144px
    20: { value: "10rem" }, // 160px
    22: { value: "11rem" }, // 176px
    24: { value: "12rem" }, // 192px
    26: { value: "13rem" }, // 208px
    28: { value: "14rem" }, // 224px
    30: { value: "15rem" }, // 240px
    32: { value: "16rem" }, // 256px
    36: { value: "18rem" }, // 288px
    40: { value: "20rem" }, // 320px
    44: { value: "22rem" }, // 352px
    48: { value: "24rem" }, // 384px
    52: { value: "26rem" }, // 416px
    56: { value: "28rem" }, // 448px
    60: { value: "30rem" }, // 480px
    64: { value: "32rem" }, // 512px
    72: { value: "36rem" }, // 576px
    80: { value: "40rem" }, // 640px
    88: { value: "44rem" }, // 704px
    96: { value: "48rem" }, // 768px
    104: { value: "52rem" }, // 832px
    112: { value: "56rem" }, // 896px
    120: { value: "60rem" }, // 960px
    128: { value: "64rem" }, // 1024px
  },
  sizes: {
    0: { value: "0" }, // 0px
    0.5: { value: "0.25rem" }, // 4px
    1: { value: "0.5rem" }, // 8px
    1.5: { value: "0.75rem" }, // 12px
    2: { value: "1rem" }, // 16px
    2.5: { value: "1.25rem" }, // 20px
    3: { value: "1.5rem" }, // 24px
    3.5: { value: "1.75rem" }, // 28px
    4: { value: "2rem" }, // 32px
    4.5: { value: "2.25rem" }, // 36px
    5: { value: "2.5rem" }, // 40px
    5.5: { value: "2.75rem" }, // 44px
    6: { value: "3rem" }, // 48px
    6.5: { value: "3.25rem" }, // 52px
    7: { value: "3.5rem" }, // 56px
    7.5: { value: "3.75rem" }, // 60px
    8: { value: "4rem" }, // 64px
    8.5: { value: "4.25rem" }, // 68px
    9: { value: "4.5rem" }, // 72px
    10: { value: "5rem" }, // 80px
    11: { value: "5.5rem" }, // 88px
    12: { value: "6rem" }, // 96px
    13: { value: "6.5rem" }, // 104px
    14: { value: "7rem" }, // 112px
    15: { value: "7.5rem" }, // 120px
    16: { value: "8rem" }, // 128px
    18: { value: "9rem" }, // 144px
    20: { value: "10rem" }, // 160px
    22: { value: "11rem" }, // 176px
    24: { value: "12rem" }, // 192px
    26: { value: "13rem" }, // 208px
    28: { value: "14rem" }, // 224px
    30: { value: "15rem" }, // 240px
    32: { value: "16rem" }, // 256px
    36: { value: "18rem" }, // 288px
    40: { value: "20rem" }, // 320px
    44: { value: "22rem" }, // 352px
    48: { value: "24rem" }, // 384px
    52: { value: "26rem" }, // 416px
    56: { value: "28rem" }, // 448px
    60: { value: "30rem" }, // 480px
    64: { value: "32rem" }, // 512px
    72: { value: "36rem" }, // 576px
    80: { value: "40rem" }, // 640px
    88: { value: "44rem" }, // 704px
    96: { value: "48rem" }, // 768px
    104: { value: "52rem" }, // 832px
    112: { value: "56rem" }, // 896px
    120: { value: "60rem" }, // 960px
    128: { value: "64rem" }, // 1024px
    // Semantic sizes (responsive breakpoints)
    xs: { value: "20rem" }, // 320px
    sm: { value: "24rem" }, // 384px
    md: { value: "28rem" }, // 448px
    lg: { value: "32rem" }, // 512px
    xl: { value: "36rem" }, // 576px
    "2xl": { value: "42rem" }, // 672px
    "3xl": { value: "48rem" }, // 768px
    "4xl": { value: "56rem" }, // 896px
    "5xl": { value: "64rem" }, // 1024px
    "6xl": { value: "72rem" }, // 1152px
    "7xl": { value: "80rem" }, // 1280px
    // Special values
    full: { value: "100%" },
    screen: { value: "100vw" },
    min: { value: "min-content" },
    max: { value: "max-content" },
    fit: { value: "fit-content" },
    auto: { value: "auto" },
    }
  },
  px: {
    spacing: {
      0: { value: "0px" }, // 0px
      0.5: { value: "4px" }, // 4px
      1: { value: "8px" }, // 8px
      1.5: { value: "12px" }, // 12px
      2: { value: "16px" }, // 16px
      2.5: { value: "20px" }, // 20px
      3: { value: "24px" }, // 24px
      3.5: { value: "28px" }, // 28px
      4: { value: "32px" }, // 32px
      4.5: { value: "36px" }, // 36px
      5: { value: "40px" }, // 40px
      5.5: { value: "44px" }, // 44px
      6: { value: "48px" }, // 48px
      6.5: { value: "52px" }, // 52px
      7: { value: "56px" }, // 56px
      7.5: { value: "60px" }, // 60px
      8: { value: "64px" }, // 64px
      8.5: { value: "68px" }, // 68px
      9: { value: "72px" }, // 72px
      10: { value: "80px" }, // 80px
      11: { value: "88px" }, // 88px
      12: { value: "96px" }, // 96px
      13: { value: "104px" }, // 104px
      14: { value: "112px" }, // 112px
      15: { value: "120px" }, // 120px
      16: { value: "128px" }, // 128px
      18: { value: "144px" }, // 144px
      20: { value: "160px" }, // 160px
      22: { value: "176px" }, // 176px
      24: { value: "192px" }, // 192px
      26: { value: "208px" }, // 208px
      28: { value: "224px" }, // 224px
      30: { value: "240px" }, // 240px
      32: { value: "256px" }, // 256px
      36: { value: "288px" }, // 288px
      40: { value: "320px" }, // 320px
      44: { value: "352px" }, // 352px
      48: { value: "384px" }, // 384px
      52: { value: "416px" }, // 416px
      56: { value: "448px" }, // 448px
      60: { value: "480px" }, // 480px
      64: { value: "512px" }, // 512px
      72: { value: "576px" }, // 576px
      80: { value: "640px" }, // 640px
      88: { value: "704px" }, // 704px
      96: { value: "768px" }, // 768px
      104: { value: "832px" }, // 832px
      112: { value: "896px" }, // 896px
      120: { value: "960px" }, // 960px
      128: { value: "1024px" }, // 1024px
    },
    sizes: {
      0: { value: "0px" }, // 0px
      0.5: { value: "4px" }, // 4px
      1: { value: "8px" }, // 8px
      1.5: { value: "12px" }, // 12px
      2: { value: "16px" }, // 16px
      2.5: { value: "20px" }, // 20px
      3: { value: "24px" }, // 24px
      3.5: { value: "28px" }, // 28px
      4: { value: "32px" }, // 32px
      4.5: { value: "36px" }, // 36px
      5: { value: "40px" }, // 40px
      5.5: { value: "44px" }, // 44px
      6: { value: "48px" }, // 48px
      6.5: { value: "52px" }, // 52px
      7: { value: "56px" }, // 56px
      7.5: { value: "60px" }, // 60px
      8: { value: "64px" }, // 64px
      8.5: { value: "68px" }, // 68px
      9: { value: "72px" }, // 72px
      10: { value: "80px" }, // 80px
      11: { value: "88px" }, // 88px
      12: { value: "96px" }, // 96px
      13: { value: "104px" }, // 104px
      14: { value: "112px" }, // 112px
      15: { value: "120px" }, // 120px
      16: { value: "128px" }, // 128px
      18: { value: "144px" }, // 144px
      20: { value: "160px" }, // 160px
      22: { value: "176px" }, // 176px
      24: { value: "192px" }, // 192px
      26: { value: "208px" }, // 208px
      28: { value: "224px" }, // 224px
      30: { value: "240px" }, // 240px
      32: { value: "256px" }, // 256px
      36: { value: "288px" }, // 288px
      40: { value: "320px" }, // 320px
      44: { value: "352px" }, // 352px
      48: { value: "384px" }, // 384px
      52: { value: "416px" }, // 416px
      56: { value: "448px" }, // 448px
      60: { value: "480px" }, // 480px
      64: { value: "512px" }, // 512px
      72: { value: "576px" }, // 576px
      80: { value: "640px" }, // 640px
      88: { value: "704px" }, // 704px
      96: { value: "768px" }, // 768px
      104: { value: "832px" }, // 832px
      112: { value: "896px" }, // 896px
      120: { value: "960px" }, // 960px
      128: { value: "1024px" }, // 1024px
      // Semantic sizes (responsive breakpoints)
      xs: { value: "320px" }, // 320px
      sm: { value: "384px" }, // 384px
      md: { value: "448px" }, // 448px
      lg: { value: "512px" }, // 512px
      xl: { value: "576px" }, // 576px
      "2xl": { value: "672px" }, // 672px
      "3xl": { value: "768px" }, // 768px
      "4xl": { value: "896px" }, // 896px
      "5xl": { value: "1024px" }, // 1024px
      "6xl": { value: "1152px" }, // 1152px
      "7xl": { value: "1280px" }, // 1280px
      // Special values
      full: { value: "100%" },
      screen: { value: "100vw" },
      min: { value: "min-content" },
      max: { value: "max-content" },
      fit: { value: "fit-content" },
      auto: { value: "auto" },
    }
  }
};

function getTokenTemplate(gridSystem: string, unitConversion: string = 'rem'): TokenTemplate {
  let templates: TokenTemplates;
  
  switch (gridSystem) {
    case '4px':
      templates = TOKENS_4PX;
      break;
    case '8px':
      templates = TOKENS_8PX;
      break;
    default:
      templates = TOKENS_8PX; // Default to 8px grid
  }
  
  return templates[unitConversion as keyof TokenTemplates] || templates.rem;
}

function generateTokenConfig(
  includeSpacing: boolean,
  includeSizes: boolean,
  gridSystem: string,
  unitConversion: string = 'rem'
): any {
  const template = getTokenTemplate(gridSystem, unitConversion);
  const tokens: any = {};

  if (includeSpacing && template.spacing) {
    tokens.spacing = template.spacing;
  }

  if (includeSizes && template.sizes) {
    tokens.sizes = template.sizes;
  }

  return {
    theme: {
      tokens
    }
  };
}

function mergeConfigurations(figmaConfig: any, tokenConfig: any | null): any {
  if (!tokenConfig) {
    return figmaConfig;
  }

  const merged = { ...figmaConfig };
  
  if (merged.theme && tokenConfig.theme) {
    // Merge tokens
    if (merged.theme.tokens && tokenConfig.theme.tokens) {
      merged.theme.tokens = { ...merged.theme.tokens, ...tokenConfig.theme.tokens };
    } else if (tokenConfig.theme.tokens) {
      merged.theme.tokens = tokenConfig.theme.tokens;
    }
    
    // Merge semantic tokens only if both have content
    const figmaSemanticTokens = merged.theme.semanticTokens;
    const tokenSemanticTokens = tokenConfig.theme.semanticTokens;
    
    if (figmaSemanticTokens && tokenSemanticTokens) {
      merged.theme.semanticTokens = { ...figmaSemanticTokens, ...tokenSemanticTokens };
    } else if (tokenSemanticTokens && Object.keys(tokenSemanticTokens).length > 0) {
      merged.theme.semanticTokens = tokenSemanticTokens;
    } else if (figmaSemanticTokens && Object.keys(figmaSemanticTokens).length > 0) {
      // Keep existing semanticTokens if they have content
      merged.theme.semanticTokens = figmaSemanticTokens;
    } else {
      // Remove semanticTokens if both are empty
      delete merged.theme.semanticTokens;
    }
  } else if (tokenConfig.theme) {
    merged.theme = tokenConfig.theme;
  }

  return merged;
}

// This shows the HTML page in "ui.html".
figma.showUI(__html__, { width: 700, height: 500 });

interface VariableValueInfo {
  modeId: string;
  modeName: string;
  value: any;
  isAlias: boolean;
  aliasId?: string;
  resolvedValue?: any;
}

interface VariableData {
  id: string;
  name: string;
  description: string;
  variableType: string;
  variableCollectionId: string;
  collectionName: string;
  values: VariableValueInfo[];
  isSemanticToken: boolean;
  pathSegments: string[];
  propertyName: string;
  prefix: string;
}

// Mapping from Figma variable prefixes to Panda CSS property names
const PREFIX_TO_PROPERTY_MAP: Record<string, string> = {
  'Color': 'colors',
  'FontSize': 'fontSizes',
  'LineHeight': 'lineHeights',
  'LetterSpacing': 'letterSpacings',
  'FontWeight': 'fontWeights',
  'BorderRadius': 'radii',
  'BorderWidth': 'borderWidths'
};

// Helper function to parse variable name and extract prefix/path
function parseVariableName(name: string): { prefix: string; pathSegments: string[]; propertyName: string } {
  // First split by '/' then by '_' to create nested structure
  const pathParts = name.split('/').map(segment => segment.trim()).filter(segment => segment.length > 0);
  const allSegments: string[] = [];
  
  pathParts.forEach(part => {
    // Split each part by '_' to create deeper nesting
    const subParts = part.split('_').filter(subPart => subPart.length > 0);
    allSegments.push(...subParts);
  });
  
  if (allSegments.length === 0) {
    throw new Error(`Invalid variable name: ${name}`);
  }
  
  const prefix = allSegments[0];
  const propertyName = PREFIX_TO_PROPERTY_MAP[prefix];
  
  if (!propertyName) {
    throw new Error(`Unknown variable prefix: ${prefix}. Supported prefixes: ${Object.keys(PREFIX_TO_PROPERTY_MAP).join(', ')}`);
  }
  
  // Convert remaining segments to lowercase for config
  const pathSegments = allSegments.slice(1).map(segment => segment.toLowerCase());
  
  return {
    prefix,
    pathSegments,
    propertyName
  };
}

// Helper function to check if a value is a variable alias
function isVariableAlias(value: any): boolean {
  return value && typeof value === 'object' && value.type === 'VARIABLE_ALIAS';
}

// Helper function to resolve variable reference
async function resolveVariableAlias(aliasId: string): Promise<any> {
  try {
    const referencedVariable = await figma.variables.getVariableByIdAsync(aliasId);
    if (referencedVariable) {
      // For now, return the first mode's value
      const firstModeId = Object.keys(referencedVariable.valuesByMode)[0];
      return referencedVariable.valuesByMode[firstModeId];
    }
  } catch (error) {
    console.warn('Failed to resolve variable alias:', aliasId, error);
  }
  return null;
}

// Helper function to convert RGBA to hex
function rgbaToHex(rgba: {r: number, g: number, b: number, a?: number}): string {
  const r = Math.round(rgba.r * 255);
  const g = Math.round(rgba.g * 255);
  const b = Math.round(rgba.b * 255);
  
  const toHex = (n: number) => {
    const hex = n.toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

// Helper function to convert px to rem with precise decimal handling
function pxToRem(pxValue: number): string {
  // Multiply by 100 to work with integers, then divide by 1600 (16 * 100)
  const result = Math.round(pxValue * 100) / 1600;
  return `${result}rem`;
}

// Helper function to convert px to em with precise decimal handling
function pxToEm(pxValue: number): string {
  // Multiply by 100 to work with integers, then divide by 1600 (16 * 100)
  const result = Math.round(pxValue * 100) / 1600;
  return `${result}em`;
}

// Helper function to generate full circle radius values
function generateFullCircleValues(_unitConversion: string = 'rem'): Record<string, { value: string }> {
  const fullCircleValues: Record<string, { value: string }> = {};
  
  // Use 100% for full circle - more semantic and CSS standard
  fullCircleValues['full'] = { value: '100%' };
  
  return fullCircleValues;
}

// Helper function to format value for Panda CSS
function formatValueForPandaCSS(value: any, variableType: string, propertyName: string = '', unitConversion: string = 'rem', letterSpacingUnit: string = 'em', _includeFullCircle: boolean = false): string {
  if (value === null || value === undefined) {
    return 'null';
  }
  
  if (variableType === 'COLOR' && typeof value === 'object' && value.r !== undefined) {
    return rgbaToHex(value);
  }
  
  if (typeof value === 'number') {
    // Handle font weight first - keep as number (no unit conversion needed)
    if (propertyName === 'fontWeights') {
      return value.toString();
    }
    
    // Handle border radius - convert px to rem/px based on unit conversion
    if (propertyName === 'radii') {
      if (unitConversion === 'rem') {
        return pxToRem(value);
      } else {
        return `${value}px`;
      }
    }
    
    // Handle different unit conversions based on variable type and property name
    if (variableType === 'FLOAT' || variableType === 'DIMENSION') {
      // Check if this is a letter spacing variable
      if (propertyName === 'letterSpacings') {
        // For letter spacing, use the letter spacing unit setting
        if (letterSpacingUnit === 'em') {
          return pxToEm(value);
        } else {
          return `${value}px`;
        }
      } else {
        // For other dimensions (spacing, sizes, fontSizes, lineHeights, borderWidths), use the general unit setting
        if (unitConversion === 'rem') {
          return pxToRem(value);
        } else {
          return `${value}px`;
        }
      }
    }
    
    return value.toString();
  }
  
  if (typeof value === 'string') {
    return value;
  }
  
  return JSON.stringify(value);
}

// Helper function to create nested object from path segments
function createNestedObject(pathSegments: string[], value: any): any {
  const result: any = {};
  let current = result;
  
  for (let i = 0; i < pathSegments.length - 1; i++) {
    current[pathSegments[i]] = {};
    current = current[pathSegments[i]];
  }
  
  current[pathSegments[pathSegments.length - 1]] = value;
  return result;
}

// Helper function to merge nested objects
function mergeDeep(target: any, source: any): any {
  for (const key in source) {
    if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
      if (!target[key]) target[key] = {};
      mergeDeep(target[key], source[key]);
    } else {
      target[key] = source[key];
    }
  }
  return target;
}

// Helper function to convert variable reference to Panda CSS format
async function getVariableReference(aliasId: string, _allVariables: VariableData[]): Promise<string> {
  try {
    const referencedVariable = await figma.variables.getVariableByIdAsync(aliasId);
    if (referencedVariable) {
      const { pathSegments, propertyName } = parseVariableName(referencedVariable.name);
      
      // Create full path with property name prefix
      const fullPath = [propertyName, ...pathSegments];
      return `{${fullPath.join('.')}}`;
    }
  } catch (error) {
    console.warn('Failed to get variable reference:', aliasId, error);
  }
  return `{unknown.${aliasId}}`;
}

// Helper function to convert config object to TypeScript/JavaScript string
function convertConfigToJavaScript(config: any, exportType: 'const' | 'export' = 'const'): string {
  const configString = JSON.stringify(config, null, 2)
    .replace(/"([^"]+)":/g, '$1:') // Remove quotes from object keys
    .replace(/: "(\{[^}]+\})"/g, ': "$1"') // Keep token references as strings
    .replace(/"/g, "'"); // Convert double quotes to single quotes for string values

  if (exportType === 'export') {
    return `export const pandaConfig = ${configString} as const;`;
  } else {
    return `const pandaConfig = ${configString} as const;`;
  }
}


// Function to generate Panda CSS config
async function generatePandaCSSConfig(variables: VariableData[], unitConversion: string = 'rem', letterSpacingUnit: string = 'em', includeFullCircle: boolean = false): Promise<any> {
  const tokens: any = {};
  const semanticTokens: any = {};
  
  for (const variable of variables) {
    if (variable.pathSegments.length === 0) continue;
    
    // Get the first mode's value (assuming "Light" or default mode)
    const firstValue = variable.values[0];
    if (!firstValue) continue;
    
    let configValue: any;
    
    if (variable.isSemanticToken && firstValue.isAlias && firstValue.aliasId) {
      // For semantic tokens, create reference
      const reference = await getVariableReference(firstValue.aliasId, variables);
      configValue = { value: reference };
    } else {
      // For base tokens, use the actual value with unit conversion options
      const formattedValue = formatValueForPandaCSS(
        firstValue.resolvedValue || firstValue.value, 
        variable.variableType,
        variable.propertyName,
        unitConversion,
        letterSpacingUnit,
        includeFullCircle
      );
      configValue = { value: formattedValue };
    }
    
    // Create nested structure
    let nestedObj: any;
    
    if (variable.isSemanticToken) {
      // For semantic tokens, don't add property prefix, use original path structure
      nestedObj = createNestedObject(variable.pathSegments, configValue);
      mergeDeep(semanticTokens, nestedObj);
    } else {
      // For base tokens, add property prefix from parsed name
      const fullPath = [variable.propertyName, ...variable.pathSegments];
      nestedObj = createNestedObject(fullPath, configValue);
      mergeDeep(tokens, nestedObj);
    }
  }
  
  // Add full circle values to radii if requested
  if (includeFullCircle && tokens.radii) {
    const fullCircleValues = generateFullCircleValues(unitConversion);
    tokens.radii = { ...tokens.radii, ...fullCircleValues };
  }

  // Only include semanticTokens if it has content
  const theme: any = {
    tokens
  };
  
  // Check if semanticTokens has any content
  if (Object.keys(semanticTokens).length > 0) {
    theme.semanticTokens = semanticTokens;
  }

  return {
    theme
  };
}

// Function to get all variables and their data
async function getAllVariables(): Promise<VariableData[]> {
  const localVariables = await figma.variables.getLocalVariablesAsync();
  const variableData: VariableData[] = [];

  for (const variable of localVariables) {
    const collection = await figma.variables.getVariableCollectionByIdAsync(variable.variableCollectionId);
    const values: VariableValueInfo[] = [];
    let isSemanticToken = false;
    
    if (collection) {
      for (const mode of collection.modes) {
        const value = variable.valuesByMode[mode.modeId];
        const isAlias = isVariableAlias(value);
        
        // If any value is an alias, this is a semantic token
        if (isAlias) {
          isSemanticToken = true;
        }

        let resolvedValue = value;
        let aliasId: string | undefined;

        if (isAlias && typeof value === 'object' && 'id' in value) {
          aliasId = (value as any).id;
          resolvedValue = await resolveVariableAlias((value as any).id);
        }

        values.push({
          modeId: mode.modeId,
          modeName: mode.name,
          value: value,
          isAlias: isAlias,
          aliasId: aliasId,
          resolvedValue: resolvedValue
        });
      }
    }

    try {
      // Parse variable name into path segments with error handling
      const { prefix, pathSegments, propertyName } = parseVariableName(variable.name);

      variableData.push({
        id: variable.id,
        name: variable.name,
        description: variable.description,
        variableType: variable.resolvedType.toString(),
        variableCollectionId: variable.variableCollectionId,
        collectionName: collection?.name || 'Unknown Collection',
        values: values,
        isSemanticToken: isSemanticToken,
        pathSegments: pathSegments,
        propertyName: propertyName,
        prefix: prefix
      });
    } catch (error) {
      console.warn(`Skipping variable ${variable.name}:`, error);
      // Skip variables with invalid names/prefixes
      continue;
    }
  }

  return variableData;
}

// Calls to "parent.postMessage" from within the HTML page will trigger this
// callback. The callback will be passed the "pluginMessage" property of the
// posted message.
figma.ui.onmessage = async (msg: {type: string; [key: string]: any}) => {
  if (msg.type === 'get-variables') {
    try {
      const variables = await getAllVariables();
      figma.ui.postMessage({ type: 'variables-data', variables });
    } catch (error) {
      console.error('Error getting variables:', error);
      figma.ui.postMessage({ type: 'variables-error', error: 'Failed to get variables' });
    }
  }

  if (msg.type === 'generate-panda-config') {
    try {
      const { unitConversion = 'rem', letterSpacingUnit = 'em', includeFullCircle = false, outputFormat = 'json' } = msg;
      const variables = await getAllVariables();
      const pandaConfig = await generatePandaCSSConfig(variables, unitConversion, letterSpacingUnit, includeFullCircle);
      
      let formattedConfig: any;
      let configString: string;
      
      if (outputFormat === 'typescript') {
        configString = convertConfigToJavaScript(pandaConfig, 'const');
        formattedConfig = { config: pandaConfig, formatted: configString, format: 'typescript' };
      } else {
        formattedConfig = { config: pandaConfig, format: 'json' };
      }
      
      figma.ui.postMessage({ type: 'panda-config-data', ...formattedConfig });
    } catch (error) {
      console.error('Error generating Panda CSS config:', error);
      figma.ui.postMessage({ type: 'panda-config-error', error: 'Failed to generate Panda CSS config' });
    }
  }

  if (msg.type === 'generate-token-template') {
    try {
      const { includeSpacing, includeSizes, gridSystem, unitConversion = 'rem', outputFormat = 'json' } = msg;
      const tokenConfig = generateTokenConfig(includeSpacing, includeSizes, gridSystem, unitConversion);
      
      let formattedConfig: any;
      let configString: string;
      
      if (outputFormat === 'typescript') {
        configString = convertConfigToJavaScript(tokenConfig, 'const');
        formattedConfig = { config: tokenConfig, formatted: configString, format: 'typescript' };
      } else {
        formattedConfig = { config: tokenConfig, format: 'json' };
      }
      
      figma.ui.postMessage({ type: 'token-template-data', ...formattedConfig });
    } catch (error) {
      console.error('Error generating token template:', error);
      figma.ui.postMessage({ type: 'token-template-error', error: 'Failed to generate token template' });
    }
  }

  if (msg.type === 'generate-combined-config') {
    try {
      const { includeSpacing, includeSizes, gridSystem, unitConversion = 'rem', letterSpacingUnit = 'em', includeFullCircle = false, outputFormat = 'json' } = msg;
      const variables = await getAllVariables();
      const figmaConfig = await generatePandaCSSConfig(variables, unitConversion, letterSpacingUnit, includeFullCircle);
      
      // Generate token templates if requested
      let tokenConfig = null;
      if (includeSpacing || includeSizes) {
        tokenConfig = generateTokenConfig(includeSpacing, includeSizes, gridSystem, unitConversion);
      }
      
      // Merge configurations
      const combinedConfig = mergeConfigurations(figmaConfig, tokenConfig);
      
      let formattedConfig: any;
      let configString: string;
      
      if (outputFormat === 'typescript') {
        configString = convertConfigToJavaScript(combinedConfig, 'const');
        formattedConfig = { config: combinedConfig, formatted: configString, format: 'typescript' };
      } else {
        formattedConfig = { config: combinedConfig, format: 'json' };
      }
      
      figma.ui.postMessage({ type: 'panda-config-data', ...formattedConfig });
    } catch (error) {
      console.error('Error generating combined config:', error);
      figma.ui.postMessage({ type: 'combined-config-error', error: 'Failed to generate combined configuration' });
    }
  }

  if (msg.type === 'get-grid-systems') {
    figma.ui.postMessage({ type: 'grid-systems-data', gridSystems: GRID_SYSTEMS });
  }

  if (msg.type === 'cancel') {
  figma.closePlugin();
  }
};
