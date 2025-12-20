Module.register("MMM-CopyMeThat", {

  defaults: {
    activeTab: "meal_plan",
    showQRCode: true,
    iframeHeight: "600px",
    iframeWidth: "800px",
    updateInterval: 60000, // 1 minute
    tabs: [
      { id: "meal_plan", label: "Meal Plan", url: "https://www.copymethat.com/meal_plan/" },
      { id: "shopping_list", label: "Shopping List", url: "https://www.copymethat.com/shopping_list/" },
      { id: "recipes", label: "Recipes", url: "https://www.copymethat.com/recipes/" }
    ]
  },

  /**
   * Apply the default styles.
   */
  getStyles() {
    return ["copymethat.css"]
  },

  /**
   * Pseudo-constructor for our module. Initialize stuff here.
   */
  start() {
    this.activeTab = this.config.activeTab
    this.qrCodeDataUrls = {}

    // Request QR codes for all tabs
    this.config.tabs.forEach((tab) => {
      this.sendSocketNotification("GENERATE_QR_CODE", { id: tab.id, url: tab.url })
    })
  },

  /**
   * Handle notifications received by the node helper.
   * So we can communicate between the node helper and the module.
   *
   * @param {string} notification - The notification identifier.
   * @param {any} payload - The payload data returned by the node helper.
   */
  socketNotificationReceived: function (notification, payload) {
    if (notification === "QR_CODE_GENERATED") {
      this.qrCodeDataUrls[payload.id] = payload.dataUrl
      this.updateDom()
    }
  },

  /**
   * Render the page we're on.
   */
  getDom() {
    const wrapper = document.createElement("div")
    wrapper.className = "copymethat-wrapper"

    // Create tabs
    const tabsContainer = document.createElement("div")
    tabsContainer.className = "tabs-container"

    this.config.tabs.forEach((tab) => {
      const tabButton = document.createElement("button")
      tabButton.className = "tab-button"
      if (tab.id === this.activeTab) {
        tabButton.classList.add("active")
      }
      tabButton.innerHTML = tab.label
      tabButton.onclick = () => this.switchTab(tab.id)
      tabsContainer.appendChild(tabButton)
    })

    wrapper.appendChild(tabsContainer)

    // Create content area
    const contentContainer = document.createElement("div")
    contentContainer.className = "content-container"

    const activeTabConfig = this.config.tabs.find(tab => tab.id === this.activeTab)

    if (activeTabConfig) {
      // Create iframe for the active tab
      const iframe = document.createElement("iframe")
      iframe.src = activeTabConfig.url
      iframe.style.width = this.config.iframeWidth
      iframe.style.height = this.config.iframeHeight
      iframe.style.border = "none"
      iframe.style.borderRadius = "8px"
      // Add security attributes for iframe
      iframe.setAttribute("sandbox", "allow-same-origin allow-scripts allow-forms")
      iframe.setAttribute("referrerpolicy", "no-referrer")
      contentContainer.appendChild(iframe)

      // Add QR code if enabled
      if (this.config.showQRCode && this.qrCodeDataUrls[this.activeTab]) {
        const qrContainer = document.createElement("div")
        qrContainer.className = "qr-container"

        const qrLabel = document.createElement("div")
        qrLabel.className = "qr-label"
        qrLabel.innerHTML = "Scan to open on phone"
        qrContainer.appendChild(qrLabel)

        const qrImage = document.createElement("img")
        qrImage.src = this.qrCodeDataUrls[this.activeTab]
        qrImage.className = "qr-code"
        qrContainer.appendChild(qrImage)

        contentContainer.appendChild(qrContainer)
      }
    }

    wrapper.appendChild(contentContainer)

    return wrapper
  },

  /**
   * Switch to a different tab
   * @param {string} tabId - The ID of the tab to switch to
   */
  switchTab(tabId) {
    const tabExists = Array.isArray(this.config.tabs) && this.config.tabs.some((tab) => tab.id === tabId)
    if (!tabExists) {
      return
    }
    this.activeTab = tabId
    this.updateDom()
  },

  /**
   * This is the place to receive notifications from other modules or the system.
   *
   * @param {string} notification The notification ID, it is preferred that it prefixes your module name
   * @param {any} payload the payload type.
   */
  notificationReceived(notification, payload) {
    if (notification === "COPYMETHAT_SWITCH_TAB") {
      this.switchTab(payload)
    }
  }
})
