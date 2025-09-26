class LocalStorageService {
  static getItem(key) {
    try {
      const item = localStorage.getItem(key);
      return item;
    } catch (error) {
      console.error('Error getting item from localStorage:', error);
      return null;
    }
  }

  static setItem(key, value) {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch (error) {
      console.error('Error setting item to localStorage:', error);
      return false;
    }
  }

  static removeItem(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Error removing item from localStorage:', error);
      return false;
    }
  }
}

export default LocalStorageService;