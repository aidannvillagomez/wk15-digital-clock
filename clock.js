
    function updateClocks() {
      const now = new Date();
      const seconds = now.getSeconds();
      const minutes = now.getMinutes();
      const hours = now.getHours();

      const secondDeg = ((seconds / 60) * 360) + 90;
      const minuteDeg = ((minutes / 60) * 360) + ((seconds/60)*6) + 90;
      const hourDeg = ((hours / 12) * 360) + ((minutes/60)*30) + 90;

      document.getElementById("second").style.transform = `rotate(${secondDeg}deg)`;
      document.getElementById("minute").style.transform = `rotate(${minuteDeg}deg)`;
      document.getElementById("hour").style.transform = `rotate(${hourDeg}deg)`;


      let h = hours < 10 ? "0" + hours : hours;
      let m = minutes < 10 ? "0" + minutes : minutes;
      let s = seconds < 10 ? "0" + seconds : seconds;
      document.getElementById("digital").textContent = `${h}:${m}:${s}`;
    }

    setInterval(updateClocks, 1000);
    updateClocks();