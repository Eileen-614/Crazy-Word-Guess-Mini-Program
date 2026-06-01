Page({
  data: {
    showRulesModal: false
  },

  startGame() {
    wx.redirectTo({
      url: '/pages/game/game'
    });
  },

  showRules() {
    this.setData({ showRulesModal: true });
  },

  hideRules() {
    this.setData({ showRulesModal: false });
  },

  stopPropagation() {
    // 阻止事件冒泡
  }
});
