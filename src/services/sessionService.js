// Session service for persisting logged-in user and UI state in localStorage

const SESSION_KEY = 'smart_attendance_session';
const UI_KEY = 'smart_attendance_ui';

export const setSessionUser = (user) => {
  try {
    const session = { userId: user?.id, user };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch (error) {
    console.error('Failed to persist session:', error);
  }
};

export const getSessionUser = () => {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw).user : null;
  } catch (error) {
    console.error('Failed to read session:', error);
    return null;
  }
};

export const clearSession = () => {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch (error) {
    console.error('Failed to clear session:', error);
  }
};

export const setActiveTab = (tabId) => {
  try {
    const ui = getUIState();
    ui.activeTab = tabId;
    localStorage.setItem(UI_KEY, JSON.stringify(ui));
  } catch (error) {
    console.error('Failed to set active tab:', error);
  }
};

export const getActiveTab = () => {
  try {
    const ui = getUIState();
    return ui.activeTab || 'overview';
  } catch {
    return 'overview';
  }
};

const getUIState = () => {
  try {
    const raw = localStorage.getItem(UI_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (error) {
    console.error('Failed to read UI state:', error);
    return {};
  }
};


