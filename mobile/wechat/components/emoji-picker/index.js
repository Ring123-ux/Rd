Component({
  data: {
    emojis: ['😀', '😄', '😂', '😊', '🥰', '😍', '😘', '😎', '🤔', '😅', '😳', '😢', '😭', '😴',
      '🙃', '😮', '🙈', '🤭', '🥺', '😤', '👍', '👏', '🙌', '🙏', '✌️', '🤝', '💪', '👋',
      '❤️', '💕', '✨', '🎉', '🌸', '🎀', '🧵', '🧸'],
  },
  methods: {
    pick(event) {
      this.triggerEvent('pick', { emoji: event.currentTarget.dataset.emoji });
    },
  },
});
