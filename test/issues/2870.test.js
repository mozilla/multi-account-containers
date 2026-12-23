const {initializeWithTab, nextTick} = require("../common");

describe("#2870", function () {
  beforeEach(async function () {
    this.webExt = await initializeWithTab({
      cookieStoreId: "firefox-default",
      url: "https://example.com"
    });
  });

  afterEach(function () {
    this.webExt.destroy();
  });

  describe("when a container is created after the add-on started", function () {
    beforeEach(async function () {
      const {browser} = this.webExt.background;
      this.newContainer = await browser.contextualIdentities.create({
        name: "Fifth",
        color: "red",
        icon: "circle"
      });
      await nextTick();
      browser.tabs.create.resetHistory();
      await browser.commands.onCommand.addListener.firstCall.args[0]("open_container_4");
    });

    it("should open a tab in it with the next keyboard shortcut", function () {
      this.webExt.background.browser.tabs.create.should.have.been.calledWith({
        cookieStoreId: this.newContainer.cookieStoreId
      });
    });
  });
});
