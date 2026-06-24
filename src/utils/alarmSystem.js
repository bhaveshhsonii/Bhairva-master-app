// Alarm System - Wake-up only has sound, others vibration + notification

export const createWakeUpAlarm = (time) => {
  return {
    id: `alarm-${Date.now()}`,
    time,
    label: 'Wake Up',
    type: 'wakeup',
    sound: true,        // 🔊 Full alarm sound
    vibration: true,    // Vibrate
    notification: true, // Notification
    active: true,
  };
};

export const createReminder = (time, label) => {
  return {
    id: `reminder-${Date.now()}`,
    time,
    label,
    type: 'reminder',
    sound: false,       // ❌ No sound
    vibration: true,    // ✓ Vibrate only
    notification: true, // ✓ Notification
    active: true,
  };
};

// Play wake-up alarm sound
export const playAlarmSound = async () => {
  const audioContext = new (window.AudioContext || window.webkitAudioContext)();
  const now = audioContext.currentTime;
  
  // Create oscillators for beep pattern
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  oscillator.frequency.value = 800; // 800 Hz beep
  gainNode.gain.setValueAtTime(0.3, now);
  gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.5);
  
  oscillator.start(now);
  oscillator.stop(now + 0.5);
  
  // Repeat beep 3 times
  for (let i = 1; i < 3; i++) {
    const startTime = now + i * 0.7;
    oscillator.frequency.setValueAtTime(800, startTime);
    gainNode.gain.setValueAtTime(0.3, startTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + 0.5);
  }
};

// Trigger vibration
export const triggerVibration = (pattern = [200, 100, 200]) => {
  if (navigator.vibrate) {
    navigator.vibrate(pattern);
  }
};

// Show notification
export const showNotification = (title, options = {}) => {
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification(title, {
      icon: '🐢',
      badge: '🐢',
      ...options,
    });
  }
};

// Request notification permission
export const requestNotificationPermission = async () => {
  if (!('Notification' in window)) {
    return false;
  }
  
  if (Notification.permission === 'granted') {
    return true;
  }
  
  if (Notification.permission !== 'denied') {
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  }
  
  return false;
};