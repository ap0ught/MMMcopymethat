# MMM-CopyMeThat

*MMM-CopyMeThat* is a module for [MagicMirror²](https://github.com/MagicMirrorOrg/MagicMirror) that displays meal plans, shopping lists, and recipes from [CopyMeThat.com](https://www.copymethat.com) with tab navigation and QR codes for mobile access.

## Features

- 📅 Display your CopyMeThat meal plan
- 🛒 Show your shopping list
- 📖 Browse your recipes
- 🔄 Tab navigation to switch between views
- 📱 QR codes to quickly open pages on your phone
- 🎨 Customizable iframe size and display options

## Screenshot

![Example of MMM-CopyMeThat](./example_1.png)

## Installation

### Install

In your terminal, go to the modules directory and clone the repository:

```bash
cd ~/MagicMirror/modules
git clone https://github.com/ap0ught/MMMcopymethat.git
cd MMMcopymethat
npm install
```

### Update

Go to the module directory and pull the latest changes:

```bash
cd ~/MagicMirror/modules/MMMcopymethat
git pull
npm install
```

## Configuration

To use this module, you have to add a configuration object to the modules array in the `config/config.js` file.

### Example configuration

Minimal configuration to use the module:

```js
{
    module: 'MMM-CopyMeThat',
    position: 'top_center',
    config: {
        activeTab: 'meal_plan'
    }
},
```

Configuration with all options:

```js
{
    module: 'MMM-CopyMeThat',
    position: 'top_center',
    config: {
        activeTab: 'meal_plan',
        showQRCode: true,
        iframeHeight: '600px',
        iframeWidth: '800px',
        updateInterval: 60000,
        tabs: [
            { id: 'meal_plan', label: 'Meal Plan', url: 'https://www.copymethat.com/meal_plan/' },
            { id: 'shopping_list', label: 'Shopping List', url: 'https://www.copymethat.com/shopping_list/' },
            { id: 'recipes', label: 'Recipes', url: 'https://www.copymethat.com/recipes/' }
        ]
    }
},
```

### Configuration options

Option|Possible values|Default|Description
------|------|------|-----------
`activeTab`|`meal_plan`, `shopping_list`, `recipes`|`meal_plan`|The tab to show when the module loads
`showQRCode`|`true`, `false`|`true`|Whether to display QR codes for mobile access
`iframeHeight`|CSS size string|`600px`|Height of the iframe displaying the CopyMeThat page
`iframeWidth`|CSS size string|`800px`|Width of the iframe displaying the CopyMeThat page
`updateInterval`|number (milliseconds)|`60000`|Interval for content refresh (not currently implemented)
`tabs`|array of tab objects|See default|Custom tab configuration with id, label, and url

## Sending notifications to the module

Notification|Payload|Description
------|------|----------
`COPYMETHAT_SWITCH_TAB`|String tab ID such as `meal_plan`, `shopping_list`, or `recipes`|Switch to a different tab programmatically

### Example notification

```javascript
this.sendNotification('COPYMETHAT_SWITCH_TAB', 'shopping_list');
```

## Developer commands

- `npm install` - Install dependencies including qrcode package.
- `node --run lint` - Run linting and formatter checks.
- `node --run lint:fix` - Fix linting and formatter issues.

## License

This project is licensed under the MIT License - see the [LICENSE.md](LICENSE.md) file for details.

## Changelog

All notable changes to this project will be documented in the [CHANGELOG.md](CHANGELOG.md) file.
