// 词库数据
const WORD_BANK = [
  { word: '大象', category: '动物' },
  { word: '企鹅', category: '动物' },
  { word: '海豚', category: '动物' },
  { word: '长颈鹿', category: '动物' },
  { word: '蜗牛', category: '动物' },
  { word: '蝴蝶', category: '动物' },
  { word: '老鹰', category: '动物' },
  { word: '鲨鱼', category: '动物' },
  { word: '孔雀', category: '动物' },
  { word: '考拉', category: '动物' },
  { word: '对牛弹琴', category: '成语' },
  { word: '画蛇添足', category: '成语' },
  { word: '守株待兔', category: '成语' },
  { word: '掩耳盗铃', category: '成语' },
  { word: '井底之蛙', category: '成语' },
  { word: '亡羊补牢', category: '成语' },
  { word: '刻舟求剑', category: '成语' },
  { word: '叶公好龙', category: '成语' },
  { word: '拔苗助长', category: '成语' },
  { word: '狐假虎威', category: '成语' },
  { word: '超人和蝙蝠侠', category: '电影' },
  { word: '功夫熊猫', category: '电影' },
  { word: '冰雪奇缘', category: '电影' },
  { word: '侏罗纪公园', category: '电影' },
  { word: '海绵宝宝', category: '电影' },
  { word: '大话西游', category: '电影' },
  { word: '让子弹飞', category: '电影' },
  { word: '疯狂动物城', category: '电影' },
  { word: '头号玩家', category: '电影' },
  { word: '流浪地球', category: '电影' },
  { word: '踢足球', category: '运动' },
  { word: '打篮球', category: '运动' },
  { word: '游泳', category: '运动' },
  { word: '滑雪', category: '运动' },
  { word: '太极拳', category: '运动' },
  { word: '马拉松', category: '运动' },
  { word: '举重', category: '运动' },
  { word: '拳击', category: '运动' },
  { word: '瑜伽', category: '运动' },
  { word: '蹦极', category: '运动' },
  { word: '冰淇淋', category: '食物' },
  { word: '火锅', category: '食物' },
  { word: '臭豆腐', category: '食物' },
  { word: '棉花糖', category: '食物' },
  { word: '小笼包', category: '食物' },
  { word: '糖葫芦', category: '食物' },
  { word: '兰州拉面', category: '食物' },
  { word: '煎饼果子', category: '食物' },
  { word: '珍珠奶茶', category: '食物' },
  { word: '北京烤鸭', category: '食物' },
];

function shuffleArray(arr) {
  var shuffled = arr.concat();
  for (var i = shuffled.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var temp = shuffled[i];
    shuffled[i] = shuffled[j];
    shuffled[j] = temp;
  }
  return shuffled;
}

var TOTAL_WORDS = 15;
var GAME_DURATION = 60;

Page({
  data: {
    score: 0,
    currentIndex: 1,
    totalWords: TOTAL_WORDS,
    timerText: '1:00',
    timerUrgent: false,
    currentWord: '',
    category: '',
    progressPercent: 0,
    scoreAnim: false
  },

  wordList: [],
  wordIndex: 0,
  timerCount: GAME_DURATION,
  timerId: null,
  isGameOver: false,

  onLoad() {
    this.initGame();
  },

  initGame() {
    this.wordList = shuffleArray(WORD_BANK).slice(0, TOTAL_WORDS);
    this.wordIndex = 0;
    this.timerCount = GAME_DURATION;
    this.isGameOver = false;

    this.setData({
      score: 0,
      currentIndex: 1,
      totalWords: TOTAL_WORDS,
      timerText: '1:00',
      timerUrgent: false,
      progressPercent: 0,
      scoreAnim: false
    });

    this.showWord();
    this.startTimer();
  },

  showWord() {
    if (this.wordIndex >= this.wordList.length) {
      this.endGame();
      return;
    }
    var item = this.wordList[this.wordIndex];
    this.setData({
      currentWord: item.word,
      category: item.category,
      currentIndex: this.wordIndex + 1,
      progressPercent: (this.wordIndex / this.wordList.length) * 100
    });
  },

  formatTime(seconds) {
    var m = Math.floor(seconds / 60);
    var s = seconds % 60;
    return (s < 10) ? m + ':0' + s : m + ':' + s;
  },

  startTimer() {
    var that = this;
    if (this.timerId) clearInterval(this.timerId);
    this.timerId = setInterval(function() {
      that.timerCount--;
      var urgent = that.timerCount <= 10;
      that.setData({
        timerText: that.formatTime(that.timerCount),
        timerUrgent: urgent
      });
      if (that.timerCount <= 0) {
        that.endGame();
      }
    }, 1000);
  },

  onCorrect() {
    if (this.isGameOver) return;
    this.setData({
      score: this.data.score + 1,
      scoreAnim: true
    });
    var that = this;
    setTimeout(function() {
      that.setData({ scoreAnim: false });
    }, 400);
    this.nextWord();
  },

  onSkip() {
    if (this.isGameOver) return;
    this.nextWord();
  },

  nextWord() {
    this.wordIndex++;
    this.showWord();
  },

  endGame() {
    if (this.isGameOver) return;
    this.isGameOver = true;
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }

    var score = this.data.score;
    var total = this.wordList.length;
    var maxScore = wx.getStorageSync('maxScore') || 0;
    if (score > maxScore) {
      wx.setStorageSync('maxScore', score);
    }

    wx.redirectTo({
      url: '/pages/result/result?score=' + score + '&total=' + total + '&maxScore=' + Math.max(score, maxScore)
    });
  },

  onUnload() {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }
});
