Component({
  properties: {
    src: { type: String, value: '' },
    width: Number,
    height: Number,
    modelScale: { type: String, value: '1 1 1' },
    modelOffset: { type: String, value: '0 0 0' },
  },

  data: { loaded: false },

  methods: {
    onAssetsLoaded(event) {
      const assets = event.detail.value;
      if (assets?.errors?.length) {
        this.triggerEvent('modelerror');
        return;
      }
      this.setData({ loaded: true });
    },

    onModelLoaded() {
      this.triggerEvent('modelready');
    },
  },
});
