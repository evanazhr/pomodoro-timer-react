export const audio = new Audio('/alarm_clock.mp3');

export const playAlarm = () => {
  audio.play();
};

export const requestNotificationPermission = () => {
    // Cek apakah browser mendukung API ini
    if (!("Notification" in window)) {
      alert("Browser ini tidak mendukung notifikasi.");
      return;
    }
    
    // Jika izin belum diberikan 
    if (Notification.permission !== "granted") {
      Notification.requestPermission()
    }
};

export const showNotification = (time : number ) => {
  if (Notification.permission === "granted") {
    new Notification("Waktu Habis!", {
      body: `${time < 25 ? time + " menit istirahat selesai, waktunya kerja lagi bre, semangaaat!!!" : time + " menit waktu fokus beres. Santuy dulu gak sihh!" } ` , 
      icon: '/clock.png' 
    });
  }
};
