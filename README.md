# 🚀 Panda Variables Config

**Convert Figma Variables to Panda CSS Tokens in Seconds!**

Transform your Figma design system variables into production-ready Panda CSS configuration tokens. Perfect for design-to-code workflows, this plugin automatically generates semantic tokens with support for colors, typography, spacing, and more.

✨ **One-click conversion** • 🎨 **Design system ready** • ⚡ **Developer friendly**

## Features

- **Convert Figma Variables**: Automatically convert Figma variables to Panda CSS tokens
- **Multiple Property Support**: Supports Color, FontSize, LineHeight, LetterSpacing, FontWeight, and BorderRadius
- **Grid System Templates**: Pre-configured spacing and size tokens for 4px and 8px grid systems
- **Unit Conversion**: Choose between px and rem units (px and em for letter-spacing)
- **Full Circle Values**: Optional inclusion of 100% border-radius for complete circles
- **Semantic Tokens**: Support for both base tokens and semantic tokens with variable references
- **Multiple Output Formats**: Export as JSON or TypeScript/JavaScript object format

## Supported Properties

| Figma Variable | Panda CSS Token | Description |
|---|---|---|
| `Color_*` | `colors` | Color values (hex, rgba) |
| `FontSize_*` | `fontSizes` | Font size values |
| `LineHeight_*` | `lineHeights` | Line height values |
| `LetterSpacing_*` | `letterSpacings` | Letter spacing values |
| `FontWeight_*` | `fontWeights` | Font weight values |
| `BorderRadius_*` | `radii` | Border radius values |
| `BorderWidth_*` | `borderWidths` | Border width values |

## Future Support

We plan to add support for additional Panda CSS token properties in future updates:

- **Spacing**: `Spacing_*` → `spacing` tokens
- **Sizes**: `Size_*` → `sizes` tokens  
- **Shadows**: `Shadow_*` → `shadows` tokens
- **Z-Index**: `ZIndex_*` → `zIndex` tokens
- **Opacity**: `Opacity_*` → `opacity` tokens
- **Border**: `Border_*` → `borders` tokens

These properties will be implemented following the same naming convention and conversion patterns as the currently supported properties.

## Variable Naming Convention

Use underscores (`_`) to separate segments in your Figma variable names:

```
PropertyName_Category_Subcategory
```

### Examples

- `Color_Primary_Blue` → `colors.primary.blue`
- `FontSize_Heading_Large` → `fontSizes.heading.large`
- `LineHeight_Body_Normal` → `lineHeights.body.normal`
- `FontWeight_Regular` → `fontWeights.regular`
- `BorderRadius_Small` → `radii.small`
- `BorderWidth_Thin` → `borderWidths.thin`

## Usage

1. **Install the Plugin**: Add this plugin to your Figma workspace
2. **Create Variables**: Set up your Figma variables following the naming convention
3. **Configure Options**:
   - Choose grid system (4px or 8px)
   - Select unit conversion (px or rem)
   - Choose letter spacing unit (px or em)
   - Select output format (JSON or TypeScript/JavaScript)
   - Optionally include full circle border-radius values
4. **Generate Config**: Click "Generate Configuration" to create your Panda CSS config
5. **Copy or Download**: Use the generated configuration in your Panda CSS setup

## Configuration Options

### Grid Systems
- **4px Grid**: Strict 4px increments (4px, 8px, 12px, 16px, etc.)
- **8px Grid**: Strict 8px increments (8px, 16px, 24px, 32px, etc.)

### Unit Conversion
- **px**: Preserve original pixel values
- **rem**: Convert to rem units (16px = 1rem)

### Letter Spacing Units
- **px**: Preserve original pixel values
- **em**: Convert to em units (16px = 1em)

### Output Formats
- **JSON**: Standard JSON format for direct use in Panda CSS configuration
- **TypeScript/JavaScript**: Object format with proper syntax for TypeScript/JavaScript files

### Full Circle Values
- **Don't include**: Only include BorderRadius variables from Figma
- **Include full circle**: Add "full" radius value (100%) for complete circles

## Token Templates

The plugin includes pre-configured token templates for spacing and sizes:

### 4px Grid System
```json
{
  "spacing": {
    "0": { "value": "0" },
    "0.5": { "value": "0.125rem" }, // 2px
    "1": { "value": "0.25rem" },    // 4px
    "1.5": { "value": "0.375rem" }, // 6px
    "2": { "value": "0.5rem" },     // 8px
    "2.5": { "value": "0.625rem" }, // 10px
    "3": { "value": "0.75rem" },    // 12px
    "3.5": { "value": "0.875rem" }, // 14px
    "4": { "value": "1rem" },       // 16px
    "4.5": { "value": "1.125rem" }, // 18px
    "5": { "value": "1.25rem" },    // 20px
    "5.5": { "value": "1.375rem" }, // 22px
    "6": { "value": "1.5rem" },     // 24px
    "6.5": { "value": "1.625rem" }, // 26px
    "7": { "value": "1.75rem" },    // 28px
    "7.5": { "value": "1.875rem" }, // 30px
    "8": { "value": "2rem" },       // 32px
    "8.5": { "value": "2.125rem" }  // 34px
  }
}
```

### 8px Grid System
```json
{
  "spacing": {
    "0": { "value": "0" },
    "0.5": { "value": "0.25rem" },  // 4px
    "1": { "value": "0.5rem" },     // 8px
    "1.5": { "value": "0.75rem" },  // 12px
    "2": { "value": "1rem" },        // 16px
    "2.5": { "value": "1.25rem" },  // 20px
    "3": { "value": "1.5rem" },     // 24px
    "3.5": { "value": "1.75rem" },  // 28px
    "4": { "value": "2rem" },       // 32px
    "4.5": { "value": "2.25rem" },  // 36px
    "5": { "value": "2.5rem" },      // 40px
    "5.5": { "value": "2.75rem" },  // 44px
    "6": { "value": "3rem" },       // 48px
    "6.5": { "value": "3.25rem" },  // 52px
    "7": { "value": "3.5rem" },     // 56px
    "7.5": { "value": "3.75rem" },  // 60px
    "8": { "value": "4rem" },       // 64px
    "8.5": { "value": "4.25rem" }   // 68px
  }
}
```

## Output Examples

### JSON Format
```json
{
  "theme": {
    "tokens": {
      "colors": {
        "primary": {
          "blue": { "value": "#0066CC" }
        }
      },
      "fontSizes": {
        "heading": {
          "large": { "value": "1.5rem" }
        }
      },
      "radii": {
        "small": { "value": "0.5rem" },
        "full": { "value": "100%" }
      }
    },
    "semanticTokens": {
      "colors": {
        "text": {
          "primary": { "value": "{colors.primary.blue}" }
        }
      }
    }
  }
}
```

### TypeScript/JavaScript Format
```typescript
const pandaConfig = {
  theme: {
    tokens: {
      colors: {
        primary: {
          blue: { value: '#0066CC' }
        }
      },
      fontSizes: {
        heading: {
          large: { value: '1.5rem' }
        }
      },
      radii: {
        small: { value: '0.5rem' },
        full: { value: '100%' }
      }
    },
    semanticTokens: {
      colors: {
        text: {
          primary: { value: '{colors.primary.blue}' }
        }
      }
    }
  }
} as const;
```

## Development

### Prerequisites

- Node.js (https://nodejs.org/)
- TypeScript: `npm install -g typescript`

### Setup

1. Clone this repository
2. Install dependencies: `npm install`
3. Install Figma plugin typings: `npm install --save-dev @figma/plugin-typings`
4. Build the plugin: `npm run build`

### Building

```bash
npm run build
```

This will compile TypeScript to JavaScript for the browser.

## License

MIT License

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.