const social = require('../../services/social');
const { choosePhoto, readPhoto } = require('../../services/photos');

Page({
  data: { text: '', photos: [], choosing: false, sending: false, emojiOpen: false, error: '' },

  onLoad(query) {
    this.api = social.forMode(query.local === '1');
  },

  input(event) {
    this.attempt = null;
    this.setData({ text: event.detail.value });
  },

  toggleEmoji() {
    this.setData({ emojiOpen: !this.data.emojiOpen });
  },

  addEmoji(event) {
    if (this.data.sending) return;
    this.attempt = null;
    this.setData({ text: social.addEmoji(this.data.text, event.detail.emoji, 1000) });
  },

  async addPhoto() {
    if (this.data.choosing || this.data.sending || this.data.photos.length >= 3) return;
    this.setData({ choosing: true, error: '' });
    try {
      const photo = await choosePhoto();
      if (photo) {
        this.attempt = null;
        this.setData({ photos: this.data.photos.concat(photo) });
      }
    } catch (error) {
      this.setData({ error: error.message });
    } finally {
      this.setData({ choosing: false });
    }
  },

  removePhoto(event) {
    if (this.data.choosing || this.data.sending) return;
    this.attempt = null;
    this.setData({ photos: this.data.photos.filter((_, index) => index !== event.currentTarget.dataset.index) });
  },

  async submit() {
    const { text, photos, choosing, sending } = this.data;
    if (choosing || sending || (!text.trim() && !photos.length)) return;
    this.setData({ sending: true, error: '' });
    try {
      if (!this.attempt) this.attempt = social.keyFor('post');
      const images = await Promise.all(photos.map(readPhoto));
      await this.api.publish(text.trim(), images, this.attempt);
      wx.showToast({ title: '已发布', icon: 'success' });
      wx.navigateBack();
    } catch (error) {
      this.setData({ error: error.message });
    } finally {
      this.setData({ sending: false });
    }
  },
});
