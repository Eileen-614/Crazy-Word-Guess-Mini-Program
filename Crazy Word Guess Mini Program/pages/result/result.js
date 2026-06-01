Page({
  data: {
    score: 0,
    total: 0,
    maxScore: 0,
    accuracy: 0,
    resultTitle: '游戏结束',
    resultEmoji: '🌱',
    evaluation: ''
  },

  onLoad: function(options) {
    var score = parseInt(options.score || '0');
    var total = parseInt(options.total || '1');
    var maxScore = parseInt(options.maxScore || '0');
    var accuracy = Math.round((score / total) * 100);

    var resultTitle, resultEmoji, evaluation;
    if (accuracy >= 80) {
      resultTitle = '太厉害了！';
      resultEmoji = '🎀';
      evaluation = '猜词大师，无人能敌！';
    } else if (accuracy >= 60) {
      resultTitle = '表现不错！';
      resultEmoji = '🌟';
      evaluation = '很有默契，继续加油！';
    } else if (accuracy >= 40) {
      resultTitle = '还可以哦';
      resultEmoji = '💗';
      evaluation = '再多练练，下次更好！';
    } else if (accuracy >= 20) {
      resultTitle = '加油哦';
      resultEmoji = '🌷';
      evaluation = '默契有待提升~';
    } else {
      resultTitle = '游戏结束';
      resultEmoji = '🌱';
      evaluation = '看来需要多些配合！';
    }

    this.setData({
      score: score,
      total: total,
      maxScore: maxScore,
      accuracy: accuracy,
      resultTitle: resultTitle,
      resultEmoji: resultEmoji,
      evaluation: evaluation
    });
  },

  playAgain: function() {
    wx.redirectTo({
      url: '/pages/game/game'
    });
  },

  goHome: function() {
    wx.redirectTo({
      url: '/pages/index/index'
    });
  }
});
