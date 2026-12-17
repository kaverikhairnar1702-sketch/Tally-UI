const storageService = {
  get(key) {
    try {
      return JSON.parse(localStorage.getItem(key)) || [];
    } catch {
      return [];
    }
  },

  save(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  },

  add(key, record) {
    const records = this.get(key);

    const newRecord = {
      ...record,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString()
    };

    this.save(key, [...records, newRecord]);
    return newRecord;
  },

  update(key, id, updates) {
    const records = this.get(key);

    const updated = records.map(item =>
      item.id === id ? { ...item, ...updates } : item
    );

    this.save(key, updated);
    return updated;
  },

  remove(key, id) {
    const records = this.get(key).filter(item => item.id !== id);
    this.save(key, records);
    return records;
  }
};

export default storageService;